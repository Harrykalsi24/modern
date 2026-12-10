"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  fetchCatalogData,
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
  refreshCatalog: () => Promise<void>;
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
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setProducts(initialProducts);
    setCategories(initialCategories);
    setError(initialError);
  }, [initialProducts, initialCategories, initialError]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const q = params.get("q");
    if (cat) setSelectedCategory(cat);
    if (q) setSearchQuery(q);
  }, []);

  const refreshCatalog = useCallback(async () => {
    setLoading(true);
    const data = await fetchCatalogData();
    if (data.error) {
      setError(data.error);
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
  }, []);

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
