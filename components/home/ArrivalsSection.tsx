import ArrivalsAndCart from "@/components/interactions/ArrivalsAndCart";
import siteContent from "@/content/site.json";

export default function ArrivalsSection() {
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
        <a
          className="btn btn--sm gap-3.5 h-10 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] whitespace-nowrap items-center pt-0 pr-[5px] pb-0 pl-4.5 [transition:background-color_.3s,color_.3s] inline-flex [background:var(--c-panel)] text-[color:var(--c-cream)] hover:[background:var(--c-panel-2)]"
          href="#loved"
          data-magnetic=""
        >
          {"Shop new arrivals "}
          <span
            className="btn__arrow w-7.5 h-7.5 [font:400_1.2rem/1_var(--font-body)] [transition:transform_.4s_var(--ease-out)] items-center [justify-items:center] grid [background:var(--c-cream)] text-[color:var(--c-panel)]"
            aria-hidden="true"
          >
            ›
          </span>
        </a>
      </div>
      <ul className="products gap-[clamp(12px,1.6vw,22px)] grid-cols-[repeat(4,minmax(0,1fr))] grid">
        {siteContent.arrivals.map((item) => (
          <li key={item.name} className="product relative">
            <figure
              className="product__media ph overflow-clip [background:radial-gradient(closest-side,#1e231e17,#0000)] relative aspect-[1] bg-[color:var(--c-paper)] mb-3.5 after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
              data-label={item.name}
            >
              <img
                src={item.image}
                alt={item.alt}
                width="960"
                height="960"
                loading="lazy"
                data-ph=""
                className="p-[10%] object-contain w-full h-full"
              />
            </figure>
            <button
              className="product__add z-[2] [background:var(--c-panel)] w-10 h-10 text-[color:var(--c-cream)] [font:400_1.4rem/1_var(--font-body)] [transition:transform_.45s_var(--ease-out),_background-color_.3s] rounded-[50%] items-center [justify-items:center] grid absolute top-3 right-3 hover:[background:var(--c-clay)]"
              type="button"
              aria-label={`Add ${item.name} to cart`}
              data-add=""
            >
              +
            </button>
            <h3 className="[font:400_1.05rem/1.1_var(--font-display)] uppercase tracking-[.02em] mb-1.5">
              {item.name}
            </h3>
            <p className="product__price gap-2.5 [font:400_var(--fs-xs)/1.3_var(--font-mono)] flex">
              <b>{item.price}</b>
              {item.wasPrice ? <s className="text-[color:var(--c-muted)]">{item.wasPrice}</s> : null}
            </p>
            <p className="product__stock [font:400_var(--fs-xs)/1.3_var(--font-mono)] text-[color:var(--c-muted)] mt-1">
              {item.stock}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
