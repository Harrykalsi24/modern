import TopSection from "@/components/home/TopSection";
import ArrivalsSection from "@/components/home/ArrivalsSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import LovedSection from "@/components/home/LovedSection";
import MadeToBeLivedInSection from "@/components/home/MadeToBeLivedInSection";
import WhySection from "@/components/home/WhySection";
import LovedPiecesTrustedbySection from "@/components/home/LovedPiecesTrustedbySection";
import CtaSection from "@/components/home/CtaSection";
import TickerMarquee from "@/components/interactions/TickerMarquee";

export default function MainContentSection() {
  return (
    <main id="main">
      <TopSection />
      <TickerMarquee />
      <div
        className="ticker overflow-clip py-3.5 px-0 [background:var(--c-panel)] text-[color:var(--c-cream)]"
        aria-hidden="true"
      >
        <div className="ticker__row [will-change:transform] items-center w-[max-content] flex">
          <span className="py-0 px-5.5 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic">
            Free delivery over $150
          </span>
          <i className="p-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic text-[color:var(--c-clay)]">
            ✦
          </i>
          <span className="py-0 px-5.5 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic">
            100-night home trial
          </span>
          <i className="p-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic text-[color:var(--c-clay)]">
            ✦
          </i>
          <span className="py-0 px-5.5 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic">
            Made in small batches
          </span>
          <i className="p-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic text-[color:var(--c-clay)]">
            ✦
          </i>
          <span className="py-0 px-5.5 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic">
            FSC-certified wood
          </span>
          <i className="p-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic text-[color:var(--c-clay)]">
            ✦
          </i>
          <span className="py-0 px-5.5 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic">
            Ten-year frame warranty
          </span>
          <i className="p-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic text-[color:var(--c-clay)]">
            ✦
          </i>
        </div>
      </div>
      <ArrivalsSection />
      <CategoriesSection />
      <LovedSection />
      <MadeToBeLivedInSection />
      <WhySection />
      <LovedPiecesTrustedbySection />
      <CtaSection />
    </main>
  );
}
