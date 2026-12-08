import ArrivalsAndCart from "@/components/interactions/ArrivalsAndCart";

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
        <li className="product relative">
          <figure
            className="product__media ph overflow-clip [background:radial-gradient(closest-side,#1e231e17,#0000)] relative aspect-[1] bg-[color:var(--c-paper)] mb-3.5 after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
            data-label="Ravn Oak Stool"
          >
            <img
              src="/arrivals/stool.webp"
              alt="Ravn three-legged stool in oiled oak"
              width="885"
              height="885"
              loading="lazy"
              data-ph=""
              className="p-[10%] object-contain w-full h-full"
            />
          </figure>
          <button
            className="product__add z-[2] [background:var(--c-panel)] w-10 h-10 text-[color:var(--c-cream)] [font:400_1.4rem/1_var(--font-body)] [transition:transform_.45s_var(--ease-out),_background-color_.3s] rounded-[50%] items-center [justify-items:center] grid absolute top-3 right-3 hover:[background:var(--c-clay)]"
            type="button"
            aria-label="Add Ravn Oak Stool to cart"
            data-add=""
          >
            +
          </button>
          <h3 className="[font:400_1.05rem/1.1_var(--font-display)] uppercase tracking-[.02em] mb-1.5">
            Ravn Oak Stool
          </h3>
          <p className="product__price gap-2.5 [font:400_var(--fs-xs)/1.3_var(--font-mono)] flex">
            <b>$220</b>
            <s className="text-[color:var(--c-muted)]">$260</s>
          </p>
          <p className="product__stock [font:400_var(--fs-xs)/1.3_var(--font-mono)] text-[color:var(--c-muted)] mt-1">
            8 left in stock
          </p>
        </li>
        <li className="product relative">
          <figure
            className="product__media ph overflow-clip [background:radial-gradient(closest-side,#1e231e17,#0000)] relative aspect-[1] bg-[color:var(--c-paper)] mb-3.5 after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
            data-label="Kaja Paper Pendant"
          >
            <img
              src="/arrivals/pendant.webp"
              alt="Kaja pleated paper pendant lamp"
              width="1100"
              height="1100"
              loading="lazy"
              data-ph=""
              className="p-[10%] object-contain w-full h-full"
            />
          </figure>
          <button
            className="product__add z-[2] [background:var(--c-panel)] w-10 h-10 text-[color:var(--c-cream)] [font:400_1.4rem/1_var(--font-body)] [transition:transform_.45s_var(--ease-out),_background-color_.3s] rounded-[50%] items-center [justify-items:center] grid absolute top-3 right-3 hover:[background:var(--c-clay)]"
            type="button"
            aria-label="Add Kaja Paper Pendant to cart"
            data-add=""
          >
            +
          </button>
          <h3 className="[font:400_1.05rem/1.1_var(--font-display)] uppercase tracking-[.02em] mb-1.5">
            Kaja Paper Pendant
          </h3>
          <p className="product__price gap-2.5 [font:400_var(--fs-xs)/1.3_var(--font-mono)] flex">
            <b>$180</b>
          </p>
          <p className="product__stock [font:400_var(--fs-xs)/1.3_var(--font-mono)] text-[color:var(--c-muted)] mt-1">
            15 left in stock
          </p>
        </li>
        <li className="product relative">
          <figure
            className="product__media ph overflow-clip [background:radial-gradient(closest-side,#1e231e17,#0000)] relative aspect-[1] bg-[color:var(--c-paper)] mb-3.5 after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
            data-label="Hilde Linen Cushion"
          >
            <img
              src="/arrivals/cushion.webp"
              alt="Hilde stonewashed linen cushion in moss"
              width="931"
              height="931"
              loading="lazy"
              data-ph=""
              className="p-[10%] object-contain w-full h-full"
            />
          </figure>
          <button
            className="product__add z-[2] [background:var(--c-panel)] w-10 h-10 text-[color:var(--c-cream)] [font:400_1.4rem/1_var(--font-body)] [transition:transform_.45s_var(--ease-out),_background-color_.3s] rounded-[50%] items-center [justify-items:center] grid absolute top-3 right-3 hover:[background:var(--c-clay)]"
            type="button"
            aria-label="Add Hilde Linen Cushion to cart"
            data-add=""
          >
            +
          </button>
          <h3 className="[font:400_1.05rem/1.1_var(--font-display)] uppercase tracking-[.02em] mb-1.5">
            Hilde Linen Cushion
          </h3>
          <p className="product__price gap-2.5 [font:400_var(--fs-xs)/1.3_var(--font-mono)] flex">
            <b>$58</b>
            <s className="text-[color:var(--c-muted)]">$72</s>
          </p>
          <p className="product__stock [font:400_var(--fs-xs)/1.3_var(--font-mono)] text-[color:var(--c-muted)] mt-1">
            30 left in stock
          </p>
        </li>
        <li className="product relative">
          <figure
            className="product__media ph overflow-clip [background:radial-gradient(closest-side,#1e231e17,#0000)] relative aspect-[1] bg-[color:var(--c-paper)] mb-3.5 after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
            data-label="Tove Ceramic Bowl"
          >
            <img
              src="/arrivals/bowl.webp"
              alt="Tove hand-thrown ceramic bowl in matte clay"
              width="941"
              height="941"
              loading="lazy"
              data-ph=""
              className="p-[10%] object-contain w-full h-full"
            />
          </figure>
          <button
            className="product__add z-[2] [background:var(--c-panel)] w-10 h-10 text-[color:var(--c-cream)] [font:400_1.4rem/1_var(--font-body)] [transition:transform_.45s_var(--ease-out),_background-color_.3s] rounded-[50%] items-center [justify-items:center] grid absolute top-3 right-3 hover:[background:var(--c-clay)]"
            type="button"
            aria-label="Add Tove Ceramic Bowl to cart"
            data-add=""
          >
            +
          </button>
          <h3 className="[font:400_1.05rem/1.1_var(--font-display)] uppercase tracking-[.02em] mb-1.5">
            Tove Ceramic Bowl
          </h3>
          <p className="product__price gap-2.5 [font:400_var(--fs-xs)/1.3_var(--font-mono)] flex">
            <b>$44</b>
          </p>
          <p className="product__stock [font:400_var(--fs-xs)/1.3_var(--font-mono)] text-[color:var(--c-muted)] mt-1">
            21 left in stock
          </p>
        </li>
      </ul>
    </section>
  );
}
