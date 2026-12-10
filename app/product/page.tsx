"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Nav from "@/components/layout/Nav";
import ContactSection from "@/components/home/ContactSection";
import DocumentClasses from "@/components/interactions/DocumentClasses";
import PageRuntime from "@/components/interactions/PageRuntime";
import ArrivalsAndCart from "@/components/interactions/ArrivalsAndCart";
import ProductDetailMotion from "@/components/interactions/ProductDetailMotion";
import ProductPreset from "@/components/products/ProductPreset";
import ProductSkeleton from "@/components/products/ProductSkeleton";
import {
  fetchProductById,
  getCachedProductSnapshot,
  type ProductDetailData,
} from "@/lib/supabase/catalog";

function ProductPageInner() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? "";
  const [state, setState] = useState<ProductDetailData & { loading: boolean }>({
    product: null,
    related: [],
    error: null,
    loading: true,
  });

  const loadProduct = useCallback(
    async (force = false) => {
      const cached = !force ? getCachedProductSnapshot(id) : null;
      if (cached) {
        setState({ ...cached.data, loading: false });
        if (cached.isFresh) return;
      } else {
        setState((prev) => ({ ...prev, loading: true, error: null }));
      }

      const fresh = await fetchProductById(id);
      if (fresh.error && cached) {
        return;
      }
      setState({ ...fresh, loading: false });
    },
    [id],
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    let active = true;

    const run = async () => {
      const cached = getCachedProductSnapshot(id);
      if (cached) {
        if (active) setState({ ...cached.data, loading: false });
        if (cached.isFresh) return;
      } else if (active) {
        setState((prev) => ({ ...prev, loading: true, error: null }));
      }

      const fresh = await fetchProductById(id);
      if (!active) return;
      if (fresh.error && cached) return;
      setState({ ...fresh, loading: false });
    };

    void run();
    return () => {
      active = false;
    };
  }, [id]);

  if (state.loading) {
    return <ProductSkeleton />;
  }

  return (
    <div key={id}>
      <PageRuntime />
      <ArrivalsAndCart />
      <ProductDetailMotion />
      <ProductPreset
        product={state.product}
        related={state.related}
        error={state.error}
        onRetry={() => void loadProduct(true)}
      />
    </div>
  );
}

export default function ProductPage() {
  return (
    <>
      <DocumentClasses />
      <Nav solid />
      <Suspense fallback={<ProductSkeleton />}>
        <ProductPageInner />
      </Suspense>
      <ContactSection subpage />
    </>
  );
}
