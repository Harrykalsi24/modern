import TopSection from "@/components/home/TopSection";
import ArrivalsSection from "@/components/home/ArrivalsSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import LovedSection from "@/components/home/LovedSection";
import MadeToBeLivedInSection from "@/components/home/MadeToBeLivedInSection";
import WhySection from "@/components/home/WhySection";
import LovedPiecesTrustedbySection from "@/components/home/LovedPiecesTrustedbySection";
import CtaSection from "@/components/home/CtaSection";
import TickerMarquee from "@/components/interactions/TickerMarquee";
import siteContent from "@/content/site.json";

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
          {siteContent.ticker.map((item) => (
            <span key={item} className="contents">
              <span className="py-0 px-5.5 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic">
                {item}
              </span>
              <i className="p-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] not-italic text-[color:var(--c-clay)]">
                ✦
              </i>
            </span>
          ))}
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
