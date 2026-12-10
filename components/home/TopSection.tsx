import HeroExperience from "@/components/interactions/HeroExperience";
import { assetUrl } from "@/lib/assets";
import siteContent from "@/content/site.json";

export default function TopSection() {
  const { hero } = siteContent;
  const firstItem = hero.items[0];

  return (
    <section
      className="hero overflow-clip [isolation:isolate] grid-cols-[74%_26%] h-[max(100svh,680px)] grid relative"
      id="top"
      aria-labelledby="hero-h"
    >
      <HeroExperience />
      <div
        className="hero__panel z-[-1] [background:radial-gradient(90%_80%_at_30%_20%,_#ffffff12,_transparent_60%),_linear-gradient(135deg,_var(--c-panel-2),_var(--c-panel)_70%)] [transform-origin:0] w-[74%] absolute top-0 bottom-0 left-0"
        aria-hidden="true"
      />
      <div className="hero__copy z-[3] pt-[calc(var(--nav-h)_+_20px)] pr-0 pb-10 pl-[var(--gutter)] max-w-140 text-[color:var(--c-cream)] self-center relative">
        <h1
          className="hero__title [font:400_var(--fs-hero)/.9_var(--font-display)] uppercase tracking-[.005em] mb-[clamp(18px,2vw,28px)]"
          id="hero-h"
          data-chars=""
        >
          <span className="line whitespace-nowrap block">{hero.titleLines[0]}</span>
          <span className="line whitespace-nowrap block">{hero.titleLines[1]}</span>
        </h1>
        <p className="hero__sub max-w-[34ch] text-[color:var(--c-cream-2)] text-[length:var(--fs-sm)] mb-7">
          {hero.subtitle}
        </p>
        <a
          className="btn gap-3.5 h-11 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] whitespace-nowrap items-center pt-0 pr-[5px] pb-0 pl-4.5 [transition:background-color_.3s,color_.3s] inline-flex [background:var(--c-cream)] text-[color:var(--c-ink)] hover:[background:#fff8ec]"
          href={hero.ctaHref}
          data-magnetic=""
        >
          {`${hero.ctaLabel} `}
          <span
            className="btn__arrow w-8.5 h-8.5 [font:400_1.2rem/1_var(--font-body)] [transition:transform_.4s_var(--ease-out)] items-center [justify-items:center] grid [background:var(--c-panel)] text-[color:var(--c-cream)]"
            aria-hidden="true"
          >
            ›
          </span>
        </a>
        <div className="proof gap-3 items-center mt-[clamp(36px,5vw,64px)] flex">
          <span className="proof__faces flex" aria-hidden="true">
            {hero.avatars.map((avatar, idx) => (
              <span
                key={avatar}
                className={`face overflow-clip rounded-[50%] block [border:2px_solid_var(--c-panel)] [background:linear-gradient(160deg,#6f7a64,#4a5543)] w-9.5 h-9.5${idx > 0 ? " -ml-3" : ""}`}
              >
                <img
                  src={assetUrl(avatar)}
                  alt=""
                  width="192"
                  height="192"
                  data-ph=""
                  className="object-cover w-full h-full"
                />
              </span>
            ))}
          </span>
          <span>
            <b className="[font:400_1.4rem/1_var(--font-display)] tracking-[.02em] block">
              <span data-count={hero.proofCount}>0</span>
              {hero.proofSuffix}
            </b>
            <small className="[font:400_var(--fs-xs)/1.2_var(--font-mono)] text-[color:var(--c-cream-2)] uppercase tracking-[.08em]">
              {hero.proofLabel}
            </small>
          </span>
        </div>
      </div>
      <div className="hero__stage z-[2] left-[38%] right-[12%] top-[calc(var(--nav-h)_+_10px)] items-center [justify-items:center] grid absolute bottom-[4%]">
        <div className="hero__fly aspect-[1] w-[min(100%,72vh)] relative">
          <div
            className="hero__floor [background:radial-gradient(closest-side,#0a0e0a59,#0000)] rounded-[50%] h-[7%] absolute bottom-[6%] left-[18%] right-[18%]"
            aria-hidden="true"
          />
          {hero.items.map((item, idx) => (
            <figure
              key={item.name}
              className={`hero__slot${idx === 0 ? " is-on" : ""} ph m-0 inset-0 [background:radial-gradient(closest-side,#f3efe629,#0000)] absolute opacity-[0] invisible after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-cream-2)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute`}
              data-label={item.name}
            >
              <img
                src={assetUrl(item.image)}
                alt={item.alt}
                width="1000"
                height="1000"
                data-ph=""
                className="object-contain [filter:drop-shadow(0_30px_40px_#14181247)] w-full h-full"
              />
            </figure>
          ))}
        </div>
        <p
          className="hero__tag gap-1 overflow-clip z-[3] text-right max-w-[calc(14vw_-_12px)] [font:500_var(--fs-xs)/1.2_var(--font-mono)] uppercase tracking-[.08em] flex-col items-end flex absolute bottom-[6%] right-0"
          aria-live="polite"
        >
          <span className="hero__tag-name block">{firstItem.name}</span>
          <span className="hero__tag-price [font:400_1.5rem/1_var(--font-display)] tracking-[.02em] block">
            {firstItem.price}
          </span>
        </p>
      </div>
      <div
        className="rail gap-[clamp(8px,1.4vh,16px)] pt-[calc(var(--nav-h)_+_10px)] pr-[var(--gutter)] pb-5 pl-0 z-[3] flex-col col-[2] self-center [justify-self:end] flex"
        role="tablist"
        aria-label="Featured electronics"
      >
        {hero.items.map((item, idx) => (
          <button
            key={item.name}
            className={`rail__item${idx === 0 ? " is-on" : ""} aspect-[1] items-center [justify-items:center] w-[clamp(54px,5vw,72px)] grid relative before:-inset-1 before:content-[""] before:[border:1px_solid_var(--c-ink)] before:opacity-[0] before:[transition:opacity_.35s,_transform_.5s_var(--ease-out)] before:rounded-[50%] before:absolute before:[transform:scale(.8)]`}
            role="tab"
            aria-selected={idx === 0 ? "true" : "false"}
            data-name={item.name}
            data-price={item.price}
          >
            <span
              className="ph [background:var(--c-bg-2)] relative w-full h-full [transition:transform_.5s_var(--ease-out)] rounded-[50%] after:p-1 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.04em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:text-[length:.58rem]"
              data-label={item.label}
            >
              <img
                src={assetUrl(item.image)}
                alt=""
                width="1000"
                height="1000"
                loading="lazy"
                data-ph=""
                className="object-contain w-full h-full"
              />
            </span>
            <span className="sr overflow-hidden [clip-path:inset(50%)] whitespace-nowrap w-[1px] h-[1px] absolute">
              {item.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
