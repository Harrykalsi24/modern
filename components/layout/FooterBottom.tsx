import Social from "@/components/layout/Social";

export default function FooterBottom() {
  return (
    <div className="footer__bottom gap-5 justify-between items-end mt-[clamp(30px,5vw,70px)] flex">
      <p
        className="footer__word overflow-clip [font:400_var(--fs-huge)/.8_var(--font-display)] text-[color:var(--c-panel)] tracking-[-.005em] pt-[.04em] flex"
        aria-label="Modern Electronics"
      >
        <span className="block">M</span>
        <span className="block">O</span>
        <span className="block">D</span>
        <span className="block">E</span>
        <span className="block">R</span>
        <span className="block">N</span>
      </p>
      <Social />
    </div>
  );
}
