"use client";

import Link from "next/link";
import LovedReveal from "@/components/interactions/LovedReveal";
import { useCatalog } from "@/components/providers/CatalogProvider";
import CatalogImage from "@/components/ui/CatalogImage";
import { formatPrice } from "@/lib/supabase/catalog";
import siteContent from "@/content/site.json";

const BADGES = ["Best seller", "Top rated", "Staff pick"];

export default function LovedSection() {
  const catalog = useCatalog();

  const liveLoved =
    catalog && catalog.products.length > 0
      ? catalog.products
          .filter((p) => p.imageUrls.length > 0 && p.status !== "out_of_stock")
          .slice(0, 3)
          .map((p, idx) => ({
            id: p.id,
            badge: BADGES[idx] ?? "Featured",
            title: p.name,
            price: formatPrice(p.price),
            wasPrice: undefined as string | undefined,
            label: p.category,
            image: p.imageUrls[0],
            alt: p.name,
          }))
      : [];

  const cards =
    liveLoved.length > 0
      ? liveLoved
      : siteContent.loved.map((c) => ({
          id: "",
          badge: c.badge,
          title: c.title,
          price: c.price,
          wasPrice: c.wasPrice,
          label: c.label,
          image: c.image,
          alt: c.alt,
        }));

  return (
    <section
      className="section max-w-[var(--max)] pt-[clamp(72px,_10vw,_140px)] pr-[var(--gutter)] pb-0 pl-[var(--gutter)] [scroll-margin-top:var(--nav-h)] [margin-inline:auto]"
      id="loved"
      aria-labelledby="loved-h"
    >
      <LovedReveal />
      <div className="head gap-6 justify-between items-end mb-[clamp(28px,3.5vw,48px)] flex">
        <h2 id="loved-h" data-lines="">
          <span className="line">Explore appliances</span>
          <span className="line">Mukerian loves most</span>
        </h2>
        <a
          className="btn btn--sm gap-3.5 h-10 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] whitespace-nowrap items-center pt-0 pr-[5px] pb-0 pl-4.5 [transition:background-color_.3s,color_.3s] inline-flex [background:var(--c-panel)] text-[color:var(--c-cream)] hover:[background:var(--c-panel-2)]"
          href="#arrivals"
          data-magnetic=""
        >
          {"View all "}
          <span
            className="btn__arrow w-7.5 h-7.5 [font:400_1.2rem/1_var(--font-body)] [transition:transform_.4s_var(--ease-out)] items-center [justify-items:center] grid [background:var(--c-cream)] text-[color:var(--c-panel)]"
            aria-hidden="true"
          >
            ›
          </span>
        </a>
      </div>
      <ul className="loved gap-[clamp(12px,1.6vw,22px)] grid-cols-[repeat(3,minmax(0,1fr))] grid">
        {cards.map((card, idx) => {
          const inner = (
            <>
              <div className="lcard__mask overflow-clip aspect-[4/5]">
                <figure
                  className="lcard__media ph [background:linear-gradient(160deg,#cbbfae,#8f8272)] relative w-full h-full after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:#f3efe6cc] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
                  data-label={card.label}
                >
                  <CatalogImage
                    src={card.image}
                    alt={card.alt}
                    width="1024"
                    height="1280"
                    loading="lazy"
                    className="object-cover w-full h-full [transition:transform_1.1s_var(--ease-out)]"
                  />
                </figure>
              </div>
              <span className="lcard__badge py-1.5 px-2.5 z-[2] [background:var(--c-cream)] text-[color:var(--c-ink)] [font:500_.64rem/1_var(--font-mono)] uppercase tracking-[.1em] absolute top-3.5 left-3.5">
                {card.badge}
              </span>
              <div className="lcard__cap z-[2] absolute bottom-4.5 left-4.5 right-4.5">
                <h3 className="[font:400_var(--fs-lg)/1_var(--font-display)] uppercase tracking-[.02em] mb-1.5">
                  {card.title}
                </h3>
                <p className="[font:400_var(--fs-xs)/1_var(--font-mono)]">
                  {`${card.price} `}
                  {card.wasPrice ? <s className="opacity-[.6] ml-1.5">{card.wasPrice}</s> : null}
                </p>
              </div>
            </>
          );

          return (
            <li
              key={card.id || `${card.title}-${idx}`}
              className={
                'lcard overflow-clip text-[color:var(--c-cream)] relative before:content-[""] before:z-[1] before:pointer-events-none before:[background:linear-gradient(#0000,#161a14b8)] before:absolute before:top-[45%] before:right-0 before:bottom-0 before:left-0'
              }
            >
              {card.id ? (
                <Link href={`/product?id=${card.id}`} className="block w-full h-full">
                  {inner}
                </Link>
              ) : (
                inner
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
