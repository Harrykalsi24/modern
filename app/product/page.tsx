"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Nav from "@/components/layout/Nav";
import ContactSection from "@/components/home/ContactSection";
import DocumentClasses from "@/components/interactions/DocumentClasses";
import PageRuntime from "@/components/interactions/PageRuntime";
import ArrivalsAndCart from "@/components/interactions/ArrivalsAndCart";
import ProductDetailMotion from "@/components/interactions/ProductDetailMotion";
import ProductPreset from "@/components/products/ProductPreset";
import { fetchProductById, type ProductDetailData } from "@/lib/supabase/catalog";

function ProductPageInner() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? "";
  const [state, setState] = useState<ProductDetailData & { loading: boolean }>({
    product: null,
    related: [],
    error: null,
    loading: true,
  });

  useEffect(() => {
    let active = true;
    setState((prev) => ({ ...prev, loading: true }));
    fetchProductById(id).then((res) => {
      if (!active) return;
      setState({ ...res, loading: false });
    });
    return () => {
      active = false;
    };
  }, [id]);

  if (state.loading) {
    return (
      <main
        id="main"
        className="max-w-[var(--max)] [margin-inline:auto] pt-[calc(var(--nav-h)_+_48px)] pb-20 px-[var(--gutter)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(24px,4vw,56px)]">
          <div className="aspect-[1] w-full bg-[color:var(--c-paper)] animate-pulse" />
          <div className="space-y-4 pt-4">
            <div className="h-4 w-32 bg-[color:var(--c-paper)] animate-pulse" />
            <div className="h-12 w-3/4 bg-[color:var(--c-paper)] animate-pulse" />
            <div className="h-8 w-28 bg-[color:var(--c-paper)] animate-pulse" />
            <div className="h-11 w-44 bg-[color:var(--c-paper)] animate-pulse" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <PageRuntime />
      <ArrivalsAndCart />
      <ProductDetailMotion />
      <ProductPreset product={state.product} related={state.related} error={state.error} />
    </>
  );
}

export default function ProductPage() {
  return (
    <>
      <DocumentClasses />
      <Nav solid />
      <Suspense
        fallback={
          <main
            id="main"
            className="max-w-[var(--max)] [margin-inline:auto] pt-[calc(var(--nav-h)_+_48px)] pb-20 px-[var(--gutter)]"
          >
            <div className="aspect-[1] max-w-md bg-[color:var(--c-paper)] animate-pulse" />
          </main>
        }
      >
        <ProductPageInner />
      </Suspense>
      <ContactSection />
    </>
  );
}
