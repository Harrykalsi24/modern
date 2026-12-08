import CategoriesMotion from "@/components/interactions/CategoriesMotion";

export default function CategoriesSection() {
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
        <span className="line">Explore every product category</span>
      </h2>
      <div className="cats__viewport overflow-clip">
        <ul className="cats__row gap-[clamp(10px,1.2vw,16px)] w-[max-content] [padding-inline:var(--gutter)] flex">
          <li>
            <a
              className="cat gap-2.5 [background:var(--c-paper)] w-[clamp(118px,12vw,164px)] [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] flex-col items-center pt-4 pr-3 pb-3.5 pl-3 [transition:background-color_.35s,color_.35s] flex hover:[background:var(--c-panel)] hover:text-[color:var(--c-cream)]"
              href="#arrivals"
            >
              <span
                className="ph [background:var(--c-bg-2)] relative aspect-[1] bg-[color:#0000] w-[72%] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
                data-label="Seating"
              >
                <img
                  src="/top/hero-chair.webp"
                  alt=""
                  width="923"
                  height="923"
                  loading="lazy"
                  data-ph=""
                  className="object-contain w-full h-full [transition:transform_.6s_var(--ease-out)]"
                />
              </span>
              Seating
            </a>
          </li>
          <li>
            <a
              className="cat gap-2.5 [background:var(--c-paper)] w-[clamp(118px,12vw,164px)] [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] flex-col items-center pt-4 pr-3 pb-3.5 pl-3 [transition:background-color_.35s,color_.35s] flex hover:[background:var(--c-panel)] hover:text-[color:var(--c-cream)]"
              href="#arrivals"
            >
              <span
                className="ph [background:var(--c-bg-2)] relative aspect-[1] bg-[color:#0000] w-[72%] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
                data-label="Lighting"
              >
                <img
                  src="/top/lamp.webp"
                  alt=""
                  width="1100"
                  height="1100"
                  loading="lazy"
                  data-ph=""
                  className="object-contain w-full h-full [transition:transform_.6s_var(--ease-out)]"
                />
              </span>
              Lighting
            </a>
          </li>
          <li>
            <a
              className="cat gap-2.5 [background:var(--c-paper)] w-[clamp(118px,12vw,164px)] [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] flex-col items-center pt-4 pr-3 pb-3.5 pl-3 [transition:background-color_.35s,color_.35s] flex hover:[background:var(--c-panel)] hover:text-[color:var(--c-cream)]"
              href="#arrivals"
            >
              <span
                className="ph [background:var(--c-bg-2)] relative aspect-[1] bg-[color:#0000] w-[72%] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
                data-label="Tables"
              >
                <img
                  src="/top/table.webp"
                  alt=""
                  width="891"
                  height="891"
                  loading="lazy"
                  data-ph=""
                  className="object-contain w-full h-full [transition:transform_.6s_var(--ease-out)]"
                />
              </span>
              Tables
            </a>
          </li>
          <li>
            <a
              className="cat gap-2.5 [background:var(--c-paper)] w-[clamp(118px,12vw,164px)] [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] flex-col items-center pt-4 pr-3 pb-3.5 pl-3 [transition:background-color_.35s,color_.35s] flex hover:[background:var(--c-panel)] hover:text-[color:var(--c-cream)]"
              href="#arrivals"
            >
              <span
                className="ph [background:var(--c-bg-2)] relative aspect-[1] bg-[color:#0000] w-[72%] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
                data-label="Throws"
              >
                <img
                  src="/top/throw.webp"
                  alt=""
                  width="973"
                  height="973"
                  loading="lazy"
                  data-ph=""
                  className="object-contain w-full h-full [transition:transform_.6s_var(--ease-out)]"
                />
              </span>
              Throws
            </a>
          </li>
          <li>
            <a
              className="cat gap-2.5 [background:var(--c-paper)] w-[clamp(118px,12vw,164px)] [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] flex-col items-center pt-4 pr-3 pb-3.5 pl-3 [transition:background-color_.35s,color_.35s] flex hover:[background:var(--c-panel)] hover:text-[color:var(--c-cream)]"
              href="#arrivals"
            >
              <span
                className="ph [background:var(--c-bg-2)] relative aspect-[1] bg-[color:#0000] w-[72%] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
                data-label="Vases"
              >
                <img
                  src="/top/vase.webp"
                  alt=""
                  width="997"
                  height="997"
                  loading="lazy"
                  data-ph=""
                  className="object-contain w-full h-full [transition:transform_.6s_var(--ease-out)]"
                />
              </span>
              Vases
            </a>
          </li>
          <li>
            <a
              className="cat gap-2.5 [background:var(--c-paper)] w-[clamp(118px,12vw,164px)] [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] flex-col items-center pt-4 pr-3 pb-3.5 pl-3 [transition:background-color_.35s,color_.35s] flex hover:[background:var(--c-panel)] hover:text-[color:var(--c-cream)]"
              href="#arrivals"
            >
              <span
                className="ph [background:var(--c-bg-2)] relative aspect-[1] bg-[color:#0000] w-[72%] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
                data-label="Cushions"
              >
                <img
                  src="/arrivals/cushion.webp"
                  alt=""
                  width="931"
                  height="931"
                  loading="lazy"
                  data-ph=""
                  className="object-contain w-full h-full [transition:transform_.6s_var(--ease-out)]"
                />
              </span>
              Cushions
            </a>
          </li>
          <li>
            <a
              className="cat gap-2.5 [background:var(--c-paper)] w-[clamp(118px,12vw,164px)] [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] flex-col items-center pt-4 pr-3 pb-3.5 pl-3 [transition:background-color_.35s,color_.35s] flex hover:[background:var(--c-panel)] hover:text-[color:var(--c-cream)]"
              href="#arrivals"
            >
              <span
                className="ph [background:var(--c-bg-2)] relative aspect-[1] bg-[color:#0000] w-[72%] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
                data-label="Pendants"
              >
                <img
                  src="/arrivals/pendant.webp"
                  alt=""
                  width="1100"
                  height="1100"
                  loading="lazy"
                  data-ph=""
                  className="object-contain w-full h-full [transition:transform_.6s_var(--ease-out)]"
                />
              </span>
              Pendants
            </a>
          </li>
          <li>
            <a
              className="cat gap-2.5 [background:var(--c-paper)] w-[clamp(118px,12vw,164px)] [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] flex-col items-center pt-4 pr-3 pb-3.5 pl-3 [transition:background-color_.35s,color_.35s] flex hover:[background:var(--c-panel)] hover:text-[color:var(--c-cream)]"
              href="#arrivals"
            >
              <span
                className="ph [background:var(--c-bg-2)] relative aspect-[1] bg-[color:#0000] w-[72%] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
                data-label="Stools"
              >
                <img
                  src="/arrivals/stool.webp"
                  alt=""
                  width="885"
                  height="885"
                  loading="lazy"
                  data-ph=""
                  className="object-contain w-full h-full [transition:transform_.6s_var(--ease-out)]"
                />
              </span>
              Stools
            </a>
          </li>
          <li>
            <a
              className="cat gap-2.5 [background:var(--c-paper)] w-[clamp(118px,12vw,164px)] [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] flex-col items-center pt-4 pr-3 pb-3.5 pl-3 [transition:background-color_.35s,color_.35s] flex hover:[background:var(--c-panel)] hover:text-[color:var(--c-cream)]"
              href="#arrivals"
            >
              <span
                className="ph [background:var(--c-bg-2)] relative aspect-[1] bg-[color:#0000] w-[72%] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
                data-label="Tableware"
              >
                <img
                  src="/arrivals/bowl.webp"
                  alt=""
                  width="941"
                  height="941"
                  loading="lazy"
                  data-ph=""
                  className="object-contain w-full h-full [transition:transform_.6s_var(--ease-out)]"
                />
              </span>
              Tableware
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
