import { getSupabaseClient } from "./client";
import { readCache, writeCache } from "./cache";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  categorySlug: string;
  brand: string;
  brandSlug: string;
  price: number;
  status: StockStatus;
  imageUrls: string[];
  updatedAt: string;
}

export interface CatalogCategory {
  id: string;
  name: string;
  slug: string;
  hue: string;
  sortOrder: number;
}

export interface CatalogData {
  products: CatalogProduct[];
  categories: CatalogCategory[];
  error: string | null;
}

export interface ProductDetailData {
  product: CatalogProduct | null;
  related: CatalogProduct[];
  error: string | null;
}

const CATALOG_CACHE_KEY = "catalog";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

let inflightCatalog: Promise<CatalogData> | null = null;
const inflightProducts = new Map<string, Promise<ProductDetailData>>();

export function isValidUuid(value: string): boolean {
  return UUID_RE.test(value.trim());
}

export function sanitizeImageUrl(url: unknown): string | null {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapCatalogRow(row: any): CatalogProduct {
  const rawUrls: unknown[] = Array.isArray(row?.image_urls) ? row.image_urls : [];
  const imageUrls = rawUrls
    .map(sanitizeImageUrl)
    .filter((u): u is string => u !== null);

  const statusRaw = row?.status;
  const status: StockStatus =
    statusRaw === "in_stock" || statusRaw === "low_stock" || statusRaw === "out_of_stock"
      ? statusRaw
      : "in_stock";

  return {
    id: String(row?.id ?? ""),
    sku: String(row?.sku ?? ""),
    name: String(row?.name ?? ""),
    category: String(row?.category ?? "Uncategorized"),
    categorySlug: String(row?.category_slug ?? ""),
    brand: String(row?.brand ?? ""),
    brandSlug: String(row?.brand_slug ?? ""),
    price: Number(row?.price ?? 0),
    status,
    imageUrls,
    updatedAt: String(row?.updated_at ?? ""),
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapCategoryRow(row: any): CatalogCategory {
  return {
    id: String(row?.id ?? ""),
    name: String(row?.name ?? ""),
    slug: String(row?.slug ?? ""),
    hue: String(row?.hue ?? "slate"),
    sortOrder: Number(row?.sort_order ?? 0),
  };
}

export function formatPrice(price: number): string {
  const num = Number.isFinite(price) ? price : 0;
  return `₹${num.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

export function stockStatusLabel(status: StockStatus): string {
  if (status === "out_of_stock") return "Out of stock";
  if (status === "low_stock") return "Low stock";
  return "In stock";
}

export async function fetchCatalogData(): Promise<CatalogData> {
  if (inflightCatalog) {
    return inflightCatalog;
  }

  const run = async (): Promise<CatalogData> => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return {
        products: [],
        categories: [],
        error: "Storefront catalog configuration is missing.",
      };
    }

    try {
      const [catalogRes, categoriesRes] = await Promise.all([
        supabase
          .from("public_catalog")
          .select("id, sku, name, category, category_slug, brand, brand_slug, price, status, image_urls, updated_at")
          .order("updated_at", { ascending: false }),
        supabase
          .from("categories")
          .select("id, name, slug, hue, sort_order")
          .order("sort_order", { ascending: true }),
      ]);

      if (catalogRes.error) {
        return {
          products: [],
          categories: [],
          error: "Unable to load products right now. Please try again shortly.",
        };
      }

      const result: CatalogData = {
        products: (catalogRes.data ?? []).map(mapCatalogRow),
        categories: categoriesRes.error ? [] : (categoriesRes.data ?? []).map(mapCategoryRow),
        error: null,
      };

      writeCache(CATALOG_CACHE_KEY, {
        products: result.products,
        categories: result.categories,
      });

      return result;
    } catch {
      return {
        products: [],
        categories: [],
        error: "Unable to connect to the product catalog.",
      };
    } finally {
      inflightCatalog = null;
    }
  };

  inflightCatalog = run();
  return inflightCatalog;
}

export function getCachedCatalogSnapshot(): {
  products: CatalogProduct[];
  categories: CatalogCategory[];
  isFresh: boolean;
} | null {
  const cached = readCache<{ products: CatalogProduct[]; categories: CatalogCategory[] }>(
    CATALOG_CACHE_KEY,
  );
  if (!cached) return null;
  return {
    products: cached.entry.data.products,
    categories: cached.entry.data.categories,
    isFresh: cached.freshness === "fresh",
  };
}

export function getCachedProductSnapshot(id: string): {
  data: ProductDetailData;
  isFresh: boolean;
} | null {
  if (!isValidUuid(id)) return null;

  const catalogSnap = getCachedCatalogSnapshot();
  if (catalogSnap) {
    const found = catalogSnap.products.find((p) => p.id === id);
    if (found) {
      const related = found.categorySlug
        ? catalogSnap.products
            .filter((p) => p.categorySlug === found.categorySlug && p.id !== found.id)
            .slice(0, 4)
        : [];
      return {
        data: { product: found, related, error: null },
        isFresh: catalogSnap.isFresh,
      };
    }
  }

  const cached = readCache<ProductDetailData>(`product:${id}`);
  if (!cached) return null;
  return {
    data: cached.entry.data,
    isFresh: cached.freshness === "fresh",
  };
}

export async function fetchProductById(id: string): Promise<ProductDetailData> {
  const trimmedId = id.trim();
  if (!trimmedId || !isValidUuid(trimmedId)) {
    return { product: null, related: [], error: null };
  }

  const existing = inflightProducts.get(trimmedId);
  if (existing) {
    return existing;
  }

  const run = async (): Promise<ProductDetailData> => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return {
        product: null,
        related: [],
        error: "Storefront catalog configuration is missing.",
      };
    }

    try {
      const { data, error } = await supabase
        .from("public_catalog")
        .select("id, sku, name, category, category_slug, brand, brand_slug, price, status, image_urls, updated_at")
        .eq("id", trimmedId)
        .maybeSingle();

      if (error) {
        return {
          product: null,
          related: [],
          error: "Unable to load this product right now.",
        };
      }

      if (!data) {
        return { product: null, related: [], error: null };
      }

      const product = mapCatalogRow(data);
      let related: CatalogProduct[] = [];

      if (product.categorySlug) {
        const relRes = await supabase
          .from("public_catalog")
          .select("id, sku, name, category, category_slug, brand, brand_slug, price, status, image_urls, updated_at")
          .eq("category_slug", product.categorySlug)
          .neq("id", product.id)
          .order("updated_at", { ascending: false })
          .limit(4);

        if (!relRes.error && relRes.data) {
          related = relRes.data.map(mapCatalogRow);
        }
      }

      const detail: ProductDetailData = { product, related, error: null };
      writeCache(`product:${trimmedId}`, detail);
      return detail;
    } catch {
      return {
        product: null,
        related: [],
        error: "Unable to connect to the product catalog.",
      };
    } finally {
      inflightProducts.delete(trimmedId);
    }
  };

  const promise = run();
  inflightProducts.set(trimmedId, promise);
  return promise;
}
