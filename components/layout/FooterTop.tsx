import Footer from "@/components/layout/Footer";
import { assetUrl } from "@/lib/assets";

export default function FooterTop() {
  return (
    <div className="footer__top gap-[clamp(20px,4vw,56px)] grid-cols-[auto_1fr_auto] items-start grid">
      <figure
        className="footer__img ph overflow-clip [background:linear-gradient(160deg,#cabfae,#9e8f79)] relative aspect-[1.2] w-[clamp(120px,14vw,200px)] after:p-3 after:inset-0 after:content-[attr(data-label)] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute"
        data-label="Modern Electronics desk"
      >
        <img
          src={assetUrl("/why/feature-detail.jpg")}
          alt="Smart home controller and wireless speaker on an oak desk"
          width="1000"
          height="1000"
          loading="lazy"
          data-ph=""
          className="object-cover w-full h-full"
        />
      </figure>
      <div className="footer__talk">
        <p className="eyebrow [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.12em] text-[color:var(--c-muted)] mb-3.5">
          Visit Mukerian Showroom
        </p>
        <a
          className={
            'footer__mail [font:400_clamp(1.6rem,_1rem_+_2.4vw,_3rem)/1_var(--font-display)] uppercase tracking-[.01em] inline-block relative after:content-[""] after:[transform-origin:100%] after:h-0.5 after:[transition:transform_.6s_var(--ease-out)] after:[background:currentColor] after:absolute after:-bottom-1.5 after:left-0 after:right-0 hover:after:[transform:scaleX(0)]'
          }
          href="mailto:hello@modernelectronics.in"
        >
          hello@modernelectronics.in
        </a>
        <p className="footer__tel [font:400_var(--fs-sm)/1_var(--font-mono)] text-[color:var(--c-muted)] mt-4.5">
          +91 1883 244 510 · GT Road, Mukerian, Punjab
        </p>
      </div>
      <Footer />
    </div>
  );
}
