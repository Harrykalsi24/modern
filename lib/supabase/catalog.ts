import { getSupabaseClient } from "./client";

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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapCatalogRow(row: any): CatalogProduct {
  const rawUrls: unknown[] = Array.isArray(row?.image_urls) ? row.image_urls : [];
  const imageUrls = rawUrls
    .filter((u): u is string => typeof u === "string" && u.trim().length > 0)
    .map((u) => u.trim());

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

    if (categoriesRes.error) {
      return {
        products: (catalogRes.data ?? []).map(mapCatalogRow),
        categories: [],
        error: null,
      };
    }

    return {
      products: (catalogRes.data ?? []).map(mapCatalogRow),
      categories: (categoriesRes.data ?? []).map(mapCategoryRow),
      error: null,
    };
  } catch {
    return {
      products: [],
      categories: [],
      error: "Unable to connect to the product catalog.",
    };
  }
}

export async function fetchProductById(id: string): Promise<ProductDetailData> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      product: null,
      related: [],
      error: "Storefront catalog configuration is missing.",
    };
  }

  const trimmedId = id.trim();
  if (!trimmedId) {
    return { product: null, related: [], error: null };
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

    return { product, related, error: null };
  } catch {
    return {
      product: null,
      related: [],
      error: "Unable to connect to the product catalog.",
    };
  }
}
