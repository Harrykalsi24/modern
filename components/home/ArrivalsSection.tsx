"use client";

import Link from "next/link";
import ArrivalsAndCart from "@/components/interactions/ArrivalsAndCart";
import { useCatalog } from "@/components/providers/CatalogProvider";
import CatalogImage from "@/components/ui/CatalogImage";
import { formatPrice, stockStatusLabel } from "@/lib/supabase/catalog";

const DEFAULT_VISIBLE_COUNT = 8;

export default function ArrivalsSection() {
  const catalog = useCatalog();

  const products = catalog?.filteredProducts ?? [];
  const selectedCategory = catalog?.selectedCategory ?? null;
  const searchQuery = catalog?.searchQuery ?? "";
  const showAll = catalog?.showAll ?? false;
  const loading = catalog?.loading ?? false;
  const error = catalog?.error ?? null;

  const isFiltered = Boolean(selectedCategory || searchQuery.trim());
  const visibleProducts =
    isFiltered || showAll ? products : products.slice(0, DEFAULT_VISIBLE_COUNT);

  const activeCategoryName = selectedCategory
    ? catalog?.categories.find((c) => c.slug === selectedCategory)?.name ?? selectedCategory
    : null;

  return (
    <section
      className="section max-w-[var(--max)] pt-[clamp(72px,_10vw,_140px)] pr-[var(--gutter)] pb-0 pl-[var(--gutter)] [scroll-margin-top:var(--nav-h)] [margin-inline:auto]"
      id="arrivals"
      aria-labelledby="arr-h"
    >
      <ArrivalsAndCart />
      <div className="head gap-6 justify-between items-end mb-[clamp(28px,3.5vw,48px)] flex">
        <h2 id="arr-h" data-lines="">
          <span className="line">Discover our latest</span>
          <span className="line">arrivals today</span>
        </h2>
        <button
          type="button"
          className="btn btn--sm gap-3.5 h-10 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] whitespace-nowrap items-center pt-0 pr-[5px] pb-0 pl-4.5 [transition:background-color_.3s,color_.3s] inline-flex [background:var(--c-panel)] text-[color:var(--c-cream)] hover:[background:var(--c-panel-2)]"
          onClick={() => {
            if (isFiltered) {
              catalog?.clearFilters();
            } else {
              catalog?.setShowAll((prev) => !prev);
            }
          }}
          data-magnetic=""
        >
          {isFiltered
            ? "Show all products "
            : showAll
              ? "Show fewer "
              : `View all (${products.length}) `}
          <span
            className="btn__arrow w-7.5 h-7.5 [font:400_1.2rem/1_var(--font-body)] [transition:transform_.4s_var(--ease-out)] items-center [justify-items:center] grid [background:var(--c-cream)] text-[color:var(--c-panel)]"
            aria-hidden="true"
          >
            ›
          </span>
        </button>
      </div>

      <div className="arrivals__mobile-search mb-5">
        <input
          type="search"
          maxLength={100}
          value={searchQuery}
          onChange={(e) => catalog?.setSearchQuery(e.target.value)}
          placeholder="Search products, brands, categories…"
          aria-label="Search products"
          className="[border:1px_solid_var(--c-line-2)] w-full h-10 text-[16px] [background:var(--c-paper)] px-3.5 placeholder:text-[color:var(--c-muted)]"
        />
      </div>

      {(isFiltered || loading) && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 [font:400_var(--fs-xs)/1.3_var(--font-mono)] uppercase tracking-[.06em] text-[color:var(--c-muted)]">
          <div className="flex flex-wrap items-center gap-3">
            {activeCategoryName && <span>Category: {activeCategoryName}</span>}
            {searchQuery.trim() && <span>Search: &ldquo;{searchQuery.trim()}&rdquo;</span>}
            <span>
              ({products.length} {products.length === 1 ? "item" : "items"})
            </span>
            {loading && <span>Syncing…</span>}
          </div>
          {isFiltered && (
            <button
              type="button"
              onClick={() => catalog?.clearFilters()}
              className="underline hover:text-[color:var(--c-ink)]"
            >
              Clear filter
            </button>
          )}
        </div>
      )}

      {error ? (
        <div
          role="alert"
          className="p-8 [background:var(--c-paper)] [border:1px_solid_var(--c-line)] text-center"
        >
          <p className="[font:400_var(--fs-sm)/1.5_var(--font-body)] text-[color:var(--c-ink)] mb-4">
            {error}
          </p>
          <button
            type="button"
            onClick={() => void catalog?.refreshCatalog({ force: true })}
            className="btn btn--sm gap-3.5 h-10 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] items-center pt-0 pr-4.5 pb-0 pl-4.5 inline-flex [background:var(--c-panel)] text-[color:var(--c-cream)]"
          >
            Retry
          </button>
        </div>
      ) : visibleProducts.length === 0 ? (
        <div className="p-10 [background:var(--c-paper)] [border:1px_solid_var(--c-line)] text-center">
          <p className="[font:400_var(--fs-sm)/1.5_var(--font-body)] text-[color:var(--c-muted)] mb-4">
            {isFiltered
              ? "No products match your current filter or search."
              : "No products are currently published in the catalog."}
          </p>
          {isFiltered && (
            <button
              type="button"
              onClick={() => catalog?.clearFilters()}
              className="btn btn--sm gap-3.5 h-10 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] items-center pt-0 pr-4.5 pb-0 pl-4.5 inline-flex [background:var(--c-panel)] text-[color:var(--c-cream)]"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <ul className="products gap-[clamp(12px,1.6vw,22px)] grid-cols-[repeat(4,minmax(0,1fr))] grid">
          {visibleProducts.map((item) => {
            const primaryImage = item.imageUrls[0] ?? "";
            return (
              <li key={item.id} className="product relative">
                <Link href={`/product?id=${item.id}`} className="block">
                  <figure
                    className="product__media ph overflow-clip [background:radial-gradient(closest-side,#1e231e17,#0000)] relative aspect-[1] bg-[color:var(--c-paper)] mb-3.5 after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
                    data-label={item.name}
                  >
                    <CatalogImage
                      src={primaryImage}
                      alt={item.name}
                      width="960"
                      height="960"
                      loading="lazy"
                      className="p-[10%] object-contain w-full h-full"
                    />
                  </figure>
                </Link>
                <button
                  className="product__add z-[2] [background:var(--c-panel)] w-10 h-10 text-[color:var(--c-cream)] [font:400_1.4rem/1_var(--font-body)] [transition:transform_.45s_var(--ease-out),_background-color_.3s] rounded-[50%] items-center [justify-items:center] grid absolute top-3 right-3 hover:[background:var(--c-clay)]"
                  type="button"
                  aria-label={`Add ${item.name} to cart`}
                  data-add=""
                >
                  +
                </button>
                <h3 className="[font:400_1.05rem/1.1_var(--font-display)] uppercase tracking-[.02em] mb-1.5">
                  <Link href={`/product?id=${item.id}`} className="hover:underline">
                    {item.name}
                  </Link>
                </h3>
                <p className="product__price gap-2.5 [font:400_var(--fs-xs)/1.3_var(--font-mono)] flex">
                  <b>{formatPrice(item.price)}</b>
                  {item.brand ? (
                    <span className="text-[color:var(--c-muted)]">{item.brand}</span>
                  ) : null}
                </p>
                <p className="product__stock [font:400_var(--fs-xs)/1.3_var(--font-mono)] text-[color:var(--c-muted)] mt-1">
                  {stockStatusLabel(item.status)}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
