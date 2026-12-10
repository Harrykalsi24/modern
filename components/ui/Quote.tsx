import { assetUrl } from "@/lib/assets";

export type QuoteProps = {
  image: string;
  text: string;
  text2: string;
  text22: string;
};

export default function Quote({ image, text, text2, text22 }: QuoteProps) {
  return (
    <li className="quote gap-5.5 p-[clamp(20px,2.2vw,30px)] [background:var(--c-paper)] [transition:box-shadow_.5s_var(--ease-out)] flex-col flex hover:shadow-[0_24px_50px_-30px_#1e231e73]">
      <div className="quote__top justify-between items-start flex">
        <span className="face overflow-clip rounded-[0] block [background:linear-gradient(160deg,#d6ccbd,#b3a58f)] w-12 h-12">
          <img
            src={assetUrl(image)}
            alt=""
            width="192"
            height="192"
            loading="lazy"
            data-ph=""
            className="object-cover w-full h-full"
          />
        </span>
        <span
          className="quote__mark [font:400_5rem/.7_var(--font-display)] text-[color:var(--c-bg-2)] inline-block"
          aria-hidden="true"
        >
          ”
        </span>
      </div>
      <blockquote className="[font:400_1.02rem/1.35_var(--font-display)] uppercase tracking-[.02em] grow shrink basis-[0%]">
        {text}
      </blockquote>
      <p className="quote__who">
        <b className="[font:500_var(--fs-xs)/1.3_var(--font-mono)] uppercase tracking-[.06em] block">{text2}</b>
        <small className="[font:400_var(--fs-xs)/1.3_var(--font-mono)] text-[color:var(--c-muted)]">{text22}</small>
      </p>
    </li>
  );
}
