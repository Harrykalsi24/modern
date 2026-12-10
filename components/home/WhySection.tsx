import Perk, { type PerkProps } from "@/components/ui/Perk";
import perksContent from "@/content/perks.json";
import WhyMotion from "@/components/interactions/WhyMotion";
import { assetUrl } from "@/lib/assets";
import siteContent from "@/content/site.json";

const perks = perksContent as PerkProps[];

export default function WhySection() {
  return (
    <section
      className="section why gap-[clamp(28px,5vw,80px)] max-w-[var(--max)] pt-[clamp(72px,_10vw,_140px)] pr-[var(--gutter)] pb-0 pl-[var(--gutter)] [scroll-margin-top:var(--nav-h)] [margin-inline:auto] grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center grid"
      id="why"
      aria-labelledby="why-h"
    >
      <WhyMotion />
      <div className="why__copy">
        <h2 id="why-h" data-lines="" className="mb-[clamp(26px,3vw,40px)]">
          <span className="line">Smarter homes</span>
          <span className="line">start right here</span>
        </h2>
        <ol className="perks gap-0 [counter-reset:perk] grid">
          {perks.map((item, i) => (
            <Perk key={i} {...item} />
          ))}
        </ol>
      </div>
      <div className="why__media aspect-[1/1.02] relative">
        <figure
          className="why__big ph overflow-clip [background:linear-gradient(160deg,#d6ccbd,#b3a58f)] absolute w-[74%] h-[82%] top-0 right-0 after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
          data-label={siteContent.why.images[0].label}
        >
          <img
            src={assetUrl(siteContent.why.images[0].src)}
            alt={siteContent.why.images[0].alt}
            width="1024"
            height="1280"
            loading="lazy"
            data-ph=""
            className="object-cover w-full h-full [transform:scale(1.15)]"
          />
        </figure>
        <figure
          className="why__small ph overflow-clip [background:linear-gradient(160deg,#cabfae,#9e8f79)] absolute aspect-[1] w-[46%] shadow-[0_0_0_10px_var(--c-bg)] bottom-0 left-0 after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
          data-label={siteContent.why.images[1].label}
        >
          <img
            src={assetUrl(siteContent.why.images[1].src)}
            alt={siteContent.why.images[1].alt}
            width="1000"
            height="1000"
            loading="lazy"
            data-ph=""
            className="object-cover w-full h-full"
          />
        </figure>
      </div>
    </section>
  );
}
