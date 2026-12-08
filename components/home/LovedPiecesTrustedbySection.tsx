import Quote, { type QuoteProps } from "@/components/ui/Quote";
import quotesContent from "@/content/quotes.json";
import ReviewsReveal from "@/components/interactions/ReviewsReveal";

const quotes = quotesContent as QuoteProps[];

export default function LovedPiecesTrustedbySection() {
  return (
    <section
      className="section max-w-[var(--max)] pt-[clamp(72px,_10vw,_140px)] pr-[var(--gutter)] pb-0 pl-[var(--gutter)] [scroll-margin-top:var(--nav-h)] [margin-inline:auto]"
      aria-labelledby="rev-h"
    >
      <ReviewsReveal />
      <h2 className="reviews__h text-center mb-[clamp(30px,4vw,54px)]" id="rev-h" data-lines="">
        <span className="line">Top-rated gear, trusted</span>
        <span className="line">by Punjab homes</span>
      </h2>
      <ul className="quotes gap-[clamp(12px,1.6vw,22px)] [perspective:1000px] grid-cols-[repeat(3,minmax(0,1fr))] grid">
        {quotes.map((item, i) => (
          <Quote key={i} {...item} />
        ))}
      </ul>
    </section>
  );
}
