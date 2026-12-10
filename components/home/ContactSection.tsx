import FooterTop from "@/components/layout/FooterTop";
import FooterBottom from "@/components/layout/FooterBottom";
import FooterReveal from "@/components/interactions/FooterReveal";

export default function ContactSection({ subpage = false }: { subpage?: boolean }) {
  return (
    <footer
      className="footer overflow-clip max-w-[var(--max)] pt-[clamp(60px,_8vw,_110px)] pr-[var(--gutter)] pb-6 pl-[var(--gutter)] [margin-inline:auto]"
      id="contact"
    >
      <FooterReveal />
      <FooterTop subpage={subpage} />
      <FooterBottom />
      <div className="footer__legal gap-4 [border-top:1px_solid_var(--c-line)] [font:400_var(--fs-xs)/1.4_var(--font-mono)] text-[color:var(--c-muted)] justify-between items-center mt-6.5 pt-4.5 flex">
        <span>© 2026 Modern Electronics, Mukerian, Punjab.</span>
        <a
          className="btn btn--sm gap-3.5 h-10 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] whitespace-nowrap items-center pt-0 pr-[5px] pb-0 pl-4.5 [transition:background-color_.3s,color_.3s] inline-flex [background:var(--c-panel)] text-[color:var(--c-cream)] hover:[background:var(--c-panel-2)]"
          href={subpage ? "#main" : "#top"}
          data-magnetic=""
        >
          {"Back to top "}
          <span
            className="btn__arrow w-7.5 h-7.5 [font:400_1.2rem/1_var(--font-body)] [transition:transform_.4s_var(--ease-out)] items-center [justify-items:center] grid [background:var(--c-cream)] text-[color:var(--c-panel)]"
            aria-hidden="true"
          >
            ↑
          </span>
        </a>
      </div>
    </footer>
  );
}
