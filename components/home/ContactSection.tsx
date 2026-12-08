import FooterTop from "@/components/layout/FooterTop";
import FooterBottom from "@/components/layout/FooterBottom";
import FooterReveal from "@/components/interactions/FooterReveal";

export default function ContactSection() {
  return (
    <footer
      className="footer overflow-clip max-w-[var(--max)] pt-[clamp(60px,_8vw,_110px)] pr-[var(--gutter)] pb-6 pl-[var(--gutter)] [margin-inline:auto]"
      id="contact"
    >
      <FooterReveal />
      <FooterTop />
      <FooterBottom />
      <p className="footer__legal gap-4 [border-top:1px_solid_var(--c-line)] [font:400_var(--fs-xs)/1.4_var(--font-mono)] text-[color:var(--c-muted)] justify-between mt-6.5 pt-4.5 flex">
        <span>© 2026 NORDA Home. All names and copy are original.</span>
        <a href="#top" className="hover:text-[color:var(--c-ink)]">
          All projects
        </a>
      </p>
    </footer>
  );
}
