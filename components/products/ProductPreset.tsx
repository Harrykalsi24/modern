"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CatalogImage from "@/components/ui/CatalogImage";
import {
  formatPrice,
  stockStatusLabel,
  type CatalogProduct,
} from "@/lib/supabase/catalog";

interface ProductPresetProps {
  product: CatalogProduct | null;
  related: CatalogProduct[];
  error: string | null;
  onRetry?: () => void;
}

export default function ProductPreset({
  product,
  related,
  error,
  onRetry,
}: ProductPresetProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [product?.id]);

  if (error) {
    return (
      <main
        id="main"
        className="max-w-[var(--max)] [margin-inline:auto] pt-[calc(var(--nav-h)_+_48px)] pb-20 px-[var(--gutter)]"
      >
        <div className="p-10 [background:var(--c-paper)] [border:1px_solid_var(--c-line)] text-center">
          <h1 className="[font:400_var(--fs-xl)/1_var(--font-display)] uppercase mb-4">
            Catalog unavailable
          </h1>
          <p className="[font:400_var(--fs-sm)/1.5_var(--font-body)] text-[color:var(--c-muted)] mb-6">
            {error}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="btn btn--sm gap-3.5 h-10 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] items-center pt-0 pr-4.5 pb-0 pl-4.5 inline-flex [background:var(--c-panel)] text-[color:var(--c-cream)]"
                data-magnetic=""
              >
                Retry
              </button>
            )}
            <Link
              href="/#arrivals"
              className="btn btn--sm gap-3.5 h-10 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] items-center pt-0 pr-4.5 pb-0 pl-4.5 [border:1px_solid_var(--c-line-2)] inline-flex"
              data-magnetic=""
            >
              Back to catalog
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main
        id="main"
        className="max-w-[var(--max)] [margin-inline:auto] pt-[calc(var(--nav-h)_+_48px)] pb-20 px-[var(--gutter)]"
      >
        <div className="p-10 [background:var(--c-paper)] [border:1px_solid_var(--c-line)] text-center">
          <h1 className="[font:400_var(--fs-xl)/1_var(--font-display)] uppercase mb-4">
            Product not found
          </h1>
          <p className="[font:400_var(--fs-sm)/1.5_var(--font-body)] text-[color:var(--c-muted)] mb-6">
            This product may have been removed or unpublished.
          </p>
          <Link
            href="/#arrivals"
            className="btn btn--sm gap-3.5 h-10 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] items-center pt-0 pr-4.5 pb-0 pl-4.5 inline-flex [background:var(--c-panel)] text-[color:var(--c-cream)]"
            data-magnetic=""
          >
            Browse all products
          </Link>
        </div>
      </main>
    );
  }

  const images = product.imageUrls;
  const activeImage = images[selectedImageIdx] ?? images[0] ?? "";
  const statusText = stockStatusLabel(product.status);

  const specs = [
    { label: "Brand", value: product.brand || "Modern Electronics" },
    { label: "Category", value: product.category || "Appliances" },
    { label: "SKU", value: product.sku || "—" },
    { label: "Availability", value: statusText },
    { label: "Warranty", value: "Authorized brand warranty" },
    { label: "Delivery", value: "Same-day Mukerian delivery" },
  ];

  return (
    <main
      id="main"
      className="max-w-[var(--max)] [margin-inline:auto] pt-[calc(var(--nav-h)_+_36px)] pb-16 px-[var(--gutter)]"
    >
      <nav
        aria-label="Breadcrumb"
        className="mb-8 [font:400_var(--fs-xs)/1.3_var(--font-mono)] uppercase tracking-[.08em] text-[color:var(--c-muted)] flex flex-wrap items-center gap-2"
      >
        <Link href="/" className="hover:text-[color:var(--c-ink)] [transition:color_.25s]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        {product.categorySlug ? (
          <>
            <Link
              href={`/?category=${encodeURIComponent(product.categorySlug)}#arrivals`}
              className="hover:text-[color:var(--c-ink)] [transition:color_.25s]"
            >
              {product.category}
            </Link>
            <span aria-hidden="true">/</span>
          </>
        ) : null}
        <span className="text-[color:var(--c-ink)]">{product.name}</span>
      </nav>

      <div className="pdetail grid grid-cols-1 md:grid-cols-2 gap-[clamp(24px,4vw,56px)] items-start">
        <div className="w-full">
          <figure
            className="pdetail__media ph overflow-clip [background:radial-gradient(closest-side,#1e231e17,#0000)] relative aspect-[1] w-full bg-[color:var(--c-paper)] mb-4 after:p-4 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
            data-label={product.name}
          >
            <CatalogImage
              src={activeImage}
              alt={product.name}
              width="1000"
              height="1000"
              loading="eager"
              className="p-[8%] object-contain w-full h-full"
            />
          </figure>

          {images.length > 1 && (
            <div
              className="grid grid-cols-4 sm:grid-cols-5 gap-3"
              role="list"
              aria-label="Product images"
            >
              {images.map((url, idx) => {
                const isSelected = idx === selectedImageIdx;
                return (
                  <button
                    key={`${url}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    aria-pressed={isSelected}
                    style={{
                      border: `1.5px solid ${isSelected ? "var(--c-panel)" : "var(--c-line)"}`,
                    }}
                    className="pdetail__thumb ph aspect-[1] w-full bg-[color:var(--c-paper)] overflow-clip relative [transition:border-color_.25s,transform_.3s_var(--ease-out)] hover:scale-[1.02]"
                    data-label={`Image ${idx + 1}`}
                  >
                    <CatalogImage
                      src={url}
                      alt={`${product.name} view ${idx + 1}`}
                      width="240"
                      height="240"
                      loading="lazy"
                      className="p-2 object-contain w-full h-full"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="pdetail__info pt-1 w-full">
          <div className="flex flex-wrap items-center gap-2.5 mb-3 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] text-[color:var(--c-muted)]">
            {product.brand && <span>{product.brand}</span>}
            {product.brand && product.category && <span aria-hidden="true">·</span>}
            {product.category && <span>{product.category}</span>}
          </div>

          <h1
            className="[font:400_clamp(2rem,1.4rem_+_2.2vw,3.1rem)/1_var(--font-display)] uppercase tracking-[.01em] mb-4"
            data-lines=""
          >
            <span className="line">{product.name}</span>
          </h1>

          <div className="flex flex-wrap items-baseline gap-4 mb-6">
            <p className="[font:400_clamp(1.5rem,1.2rem_+_1vw,2rem)/1_var(--font-display)] tracking-[.02em]">
              {formatPrice(product.price)}
            </p>
            <span
              className="py-1 px-2.5 [font:500_.68rem/1_var(--font-mono)] uppercase tracking-[.08em]"
              style={{
                background:
                  product.status === "out_of_stock"
                    ? "var(--c-paper)"
                    : "var(--c-panel)",
                color:
                  product.status === "out_of_stock"
                    ? "var(--c-muted)"
                    : "var(--c-cream)",
                border: "1px solid var(--c-line)",
              }}
            >
              {statusText}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 mb-8">
            <button
              type="button"
              data-add=""
              data-magnetic=""
              disabled={product.status === "out_of_stock"}
              className="btn gap-3.5 h-11 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] whitespace-nowrap items-center pt-0 pr-[5px] pb-0 pl-5 [transition:background-color_.3s,color_.3s] inline-flex [background:var(--c-panel)] text-[color:var(--c-cream)] hover:[background:var(--c-panel-2)] disabled:opacity-50"
            >
              {product.status === "out_of_stock" ? "Out of stock" : "Add to cart "}
              <span
                className="btn__arrow w-8.5 h-8.5 [font:400_1.2rem/1_var(--font-body)] [transition:transform_.4s_var(--ease-out)] items-center [justify-items:center] grid [background:var(--c-cream)] text-[color:var(--c-panel)]"
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <Link
              href="/#arrivals"
              data-magnetic=""
              className="btn gap-3.5 h-11 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] whitespace-nowrap items-center pt-0 pr-5 pb-0 pl-5 [border:1px_solid_var(--c-line-2)] [transition:background-color_.3s] inline-flex hover:[background:var(--c-paper)]"
            >
              Back to catalog
            </Link>
          </div>

          <dl className="[border-top:1px_solid_var(--c-line)] divide-y divide-[var(--c-line)]">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="py-3 flex items-center justify-between gap-4 [font:400_var(--fs-xs)/1.4_var(--font-mono)] uppercase tracking-[.06em]"
              >
                <dt className="text-[color:var(--c-muted)]">{spec.label}</dt>
                <dd className="text-right text-[color:var(--c-ink)]">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section
          className="mt-20 pt-12 [border-top:1px_solid_var(--c-line)]"
          aria-labelledby="rel-h"
        >
          <div className="head gap-6 justify-between items-end mb-[clamp(24px,3vw,40px)] flex">
            <h2 id="rel-h" data-lines="">
              <span className="line">More in {product.category}</span>
            </h2>
            {product.categorySlug && (
              <Link
                href={`/?category=${encodeURIComponent(product.categorySlug)}#arrivals`}
                className="btn btn--sm gap-3.5 h-10 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] whitespace-nowrap items-center pt-0 pr-[5px] pb-0 pl-4.5 [transition:background-color_.3s,color_.3s] inline-flex [background:var(--c-panel)] text-[color:var(--c-cream)] hover:[background:var(--c-panel-2)]"
                data-magnetic=""
              >
                {"View category "}
                <span
                  className="btn__arrow w-7.5 h-7.5 [font:400_1.2rem/1_var(--font-body)] [transition:transform_.4s_var(--ease-out)] items-center [justify-items:center] grid [background:var(--c-cream)] text-[color:var(--c-panel)]"
                  aria-hidden="true"
                >
                  ›
                </span>
              </Link>
            )}
          </div>
          <ul className="products gap-[clamp(12px,1.6vw,22px)] grid-cols-[repeat(4,minmax(0,1fr))] grid">
            {related.map((item) => (
              <li key={item.id} className="product relative">
                <Link href={`/product?id=${item.id}`} className="block">
                  <figure
                    className="product__media ph overflow-clip [background:radial-gradient(closest-side,#1e231e17,#0000)] relative aspect-[1] bg-[color:var(--c-paper)] mb-3.5 after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
                    data-label={item.name}
                  >
                    <CatalogImage
                      src={item.imageUrls[0] ?? ""}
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
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
