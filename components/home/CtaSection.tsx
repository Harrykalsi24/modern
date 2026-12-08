import CtaMotion from "@/components/interactions/CtaMotion";

export default function CtaSection() {
  return (
    <section
      className="cta overflow-clip py-15 px-[var(--gutter)] min-h-[clamp(460px,62vw,720px)] items-center [justify-items:center] mt-[clamp(72px,10vw,140px)] grid relative"
      aria-labelledby="cta-h"
    >
      <CtaMotion />
      <figure
        className="cta__bg ph inset-y-[-12%] inset-x-0 [background:linear-gradient(160deg,#cfc4b4,#9d9080)] absolute after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
        data-label="Two friends choosing a sofa"
      >
        <img
          src="/cta/cta.jpg"
          alt=""
          width="1536"
          height="1024"
          loading="lazy"
          data-ph=""
          className="object-cover w-full h-full"
        />
      </figure>
      <div className="cta__card p-[clamp(26px,3.5vw,48px)] [background:var(--c-paper)] grid-cols-[1fr_auto] items-end gap-y-4.5 gap-x-7 w-[min(760px,100%)] grid relative">
        <h2 id="cta-h" data-lines="" className="col-[1/-1] [font-size:clamp(1.8rem,1.2rem_+_2vw,3rem)]">
          <span className="line">Own less, choose better,</span>
          <span className="line">love it longer</span>
        </h2>
        <p className="text-[length:var(--fs-sm)] text-[color:var(--c-muted)] max-w-[46ch]">
          Not sure what fits your room? Send us a photo and a stylist will reply with three pieces that belong there —
          free, within a day.
        </p>
        <a
          className="btn btn--sm gap-3.5 h-10 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] whitespace-nowrap items-center pt-0 pr-[5px] pb-0 pl-4.5 [transition:background-color_.3s,color_.3s] inline-flex [background:var(--c-panel)] text-[color:var(--c-cream)] hover:[background:var(--c-panel-2)]"
          href="#contact"
          data-magnetic=""
        >
          {"Contact us "}
          <span
            className="btn__arrow w-7.5 h-7.5 [font:400_1.2rem/1_var(--font-body)] [transition:transform_.4s_var(--ease-out)] items-center [justify-items:center] grid [background:var(--c-cream)] text-[color:var(--c-panel)]"
            aria-hidden="true"
          >
            ›
          </span>
        </a>
      </div>
    </section>
  );
}
