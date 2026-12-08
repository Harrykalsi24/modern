import CategoriesMotion from "@/components/interactions/CategoriesMotion";
import siteContent from "@/content/site.json";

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
        <span className="line">Explore every electronics category</span>
      </h2>
      <div className="cats__viewport overflow-clip">
        <ul className="cats__row gap-[clamp(10px,1.2vw,16px)] w-[max-content] [padding-inline:var(--gutter)] flex">
          {siteContent.categories.map((cat) => (
            <li key={cat.label}>
              <a
                className="cat gap-2.5 [background:var(--c-paper)] w-[clamp(118px,12vw,164px)] [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] flex-col items-center pt-4 pr-3 pb-3.5 pl-3 [transition:background-color_.35s,color_.35s] flex hover:[background:var(--c-panel)] hover:text-[color:var(--c-cream)]"
                href="#arrivals"
              >
                <span
                  className="ph [background:var(--c-bg-2)] relative aspect-[1] bg-[color:#0000] w-[72%] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
                  data-label={cat.label}
                >
                  <img
                    src={cat.image}
                    alt=""
                    width="960"
                    height="960"
                    loading="lazy"
                    data-ph=""
                    className="object-contain w-full h-full [transition:transform_.5s_var(--ease-out)]"
                  />
                </span>
                {cat.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
