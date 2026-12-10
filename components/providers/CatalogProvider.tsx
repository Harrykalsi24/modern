"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  fetchCatalogData,
  getCachedCatalogSnapshot,
  type CatalogCategory,
  type CatalogProduct,
} from "@/lib/supabase/catalog";

interface CatalogContextValue {
  products: CatalogProduct[];
  categories: CatalogCategory[];
  filteredProducts: CatalogProduct[];
  selectedCategory: string | null;
  setSelectedCategory: (slug: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showAll: boolean;
  setShowAll: React.Dispatch<React.SetStateAction<boolean>>;
  loading: boolean;
  error: string | null;
  refreshCatalog: (options?: { force?: boolean }) => Promise<void>;
  clearFilters: () => void;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

interface CatalogProviderProps {
  initialProducts: CatalogProduct[];
  initialCategories: CatalogCategory[];
  initialError: string | null;
  children: React.ReactNode;
}

export function CatalogProvider({
  initialProducts,
  initialCategories,
  initialError,
  children,
}: CatalogProviderProps) {
  const [products, setProducts] = useState<CatalogProduct[]>(initialProducts);
  const [categories, setCategories] = useState<CatalogCategory[]>(initialCategories);
  const [error, setError] = useState<string | null>(initialError);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQueryState] = useState("");
  const [showAll, setShowAll] = useState(false);

  const setSearchQuery = useCallback((query: string) => {
    setSearchQueryState(query.slice(0, 100));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const q = params.get("q");
    if (cat) setSelectedCategory(cat.slice(0, 100));
    if (q) setSearchQuery(q);
  }, [setSearchQuery]);

  const refreshCatalog = useCallback(async (options?: { force?: boolean }) => {
    const force = options?.force ?? false;
    const cached = getCachedCatalogSnapshot();

    if (cached && cached.products.length > 0) {
      setProducts(cached.products);
      setCategories(cached.categories);
      setError(null);
      if (!force && cached.isFresh) {
        return;
      }
    }

    if (!cached || force) {
      setLoading(true);
    }

    const data = await fetchCatalogData();
    if (data.error) {
      if (!cached || cached.products.length === 0) {
        setError(data.error);
      }
    } else {
      setProducts(data.products);
      setCategories(data.categories);
      setError(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void refreshCatalog();
    const onFocus = () => {
      void refreshCatalog();
    };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [refreshCatalog]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      if (selectedCategory && item.categorySlug !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      );
    });
  }, [products, selectedCategory, searchQuery]);

  const clearFilters = useCallback(() => {
    setSelectedCategory(null);
    setSearchQuery("");
  }, [setSearchQuery]);

  const value = useMemo<CatalogContextValue>(
    () => ({
      products,
      categories,
      filteredProducts,
      selectedCategory,
      setSelectedCategory,
      searchQuery,
      setSearchQuery,
      showAll,
      setShowAll,
      loading,
      error,
      refreshCatalog,
      clearFilters,
    }),
    [
      products,
      categories,
      filteredProducts,
      selectedCategory,
      searchQuery,
      setSearchQuery,
      showAll,
      loading,
      error,
      refreshCatalog,
      clearFilters,
    ],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogContextValue | null {
  return useContext(CatalogContext);
}
