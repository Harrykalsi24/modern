"use client";

import CategoriesMotion from "@/components/interactions/CategoriesMotion";
import { useCatalog } from "@/components/providers/CatalogProvider";
import CatalogImage from "@/components/ui/CatalogImage";
import { scrollToTarget } from "@/lib/motion/smooth-scroll";
import siteContent from "@/content/site.json";

export default function CategoriesSection() {
  const catalog = useCatalog();

  const liveCategories =
    catalog && catalog.categories.length > 0
      ? catalog.categories.map((cat) => {
          const match = catalog.products.find(
            (p) => p.categorySlug === cat.slug && p.imageUrls.length > 0,
          );
          const staticMatch = siteContent.categories.find(
            (c) => c.label.toLowerCase() === cat.name.toLowerCase(),
          );
          return {
            id: cat.id,
            label: cat.name,
            slug: cat.slug,
            image: match?.imageUrls[0] ?? staticMatch?.image ?? "",
          };
        })
      : siteContent.categories.map((c) => ({
          id: c.label,
          label: c.label,
          slug: c.label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          image: c.image,
        }));

  const handleCategoryClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (!catalog) return;
    e.preventDefault();
    catalog.setSelectedCategory(catalog.selectedCategory === slug ? null : slug);
    scrollToTarget("#arrivals");
  };

  return (
    <section
      className="section cats max-w-[none] pt-[clamp(72px,_10vw,_140px)] pb-0 [scroll-margin-top:var(--nav-h)] [margin-inline:auto] [padding-inline:0]"
      id="categories"
      aria-labelledby="cat-h"
    >
      <CategoriesMotion />
      <h2
        className="cats__h text-center [padding-inline:var(--gutter)] mb-[clamp(26px,3vw,40px)] [font-size:clamp(1.6rem,1rem_+_2vw,2.6rem)]"
        id="cat-h"
        data-lines=""
      >
        <span className="line">Explore every electronics category</span>
      </h2>
      <div className="cats__viewport overflow-clip">
        <ul className="cats__row gap-[clamp(10px,1.2vw,16px)] w-[max-content] [padding-inline:var(--gutter)] flex">
          {liveCategories.map((cat) => {
            const isActive = catalog?.selectedCategory === cat.slug;
            return (
              <li key={cat.id}>
                <a
                  className={`cat gap-2.5 w-[clamp(118px,12vw,164px)] [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] flex-col items-center pt-4 pr-3 pb-3.5 pl-3 [transition:background-color_.35s,color_.35s] flex hover:[background:var(--c-panel)] hover:text-[color:var(--c-cream)] ${
                    isActive
                      ? "[background:var(--c-panel)] text-[color:var(--c-cream)]"
                      : "[background:var(--c-paper)]"
                  }`}
                  href="#arrivals"
                  onClick={(e) => handleCategoryClick(e, cat.slug)}
                  aria-pressed={isActive ? "true" : "false"}
                >
                  <span
                    className="ph block shrink-0 overflow-hidden [background:var(--c-bg-2)] relative w-[92px] h-[92px] bg-[color:#0000] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
                    data-label={cat.label}
                  >
                    <CatalogImage
                      src={cat.image}
                      alt=""
                      width="92"
                      height="92"
                      loading="lazy"
                      className="object-contain p-1.5 w-full h-full [transition:transform_.5s_var(--ease-out)]"
                    />
                  </span>
                  {cat.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
