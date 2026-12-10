import Link from "next/link";

const footerLinkClass =
  "[font:400_1rem/1.1_var(--font-display)] uppercase tracking-[.03em] [transition:color_.25s,_transform_.4s_var(--ease-out)] hover:text-[color:var(--c-clay)] hover:[transform:translate(-4px)]";

export default function Footer({ subpage = false }: { subpage?: boolean }) {
  if (subpage) {
    return (
      <nav className="footer__links gap-2 text-right grid" aria-label="Footer">
        <Link href="/#top" className={footerLinkClass}>
          Home
        </Link>
        <Link href="/#arrivals" className={footerLinkClass}>
          New arrivals
        </Link>
        <Link href="/#categories" className={footerLinkClass}>
          Categories
        </Link>
        <Link href="/#loved" className={footerLinkClass}>
          Best sellers
        </Link>
        <Link href="/#why" className={footerLinkClass}>
          About us
        </Link>
        <a href="#contact" className={footerLinkClass}>
          Contact us
        </a>
      </nav>
    );
  }

  return (
    <nav className="footer__links gap-2 text-right grid" aria-label="Footer">
      <a href="#top" className={footerLinkClass}>
        Home
      </a>
      <a href="#arrivals" className={footerLinkClass}>
        New arrivals
      </a>
      <a href="#categories" className={footerLinkClass}>
        Categories
      </a>
      <a href="#loved" className={footerLinkClass}>
        Best sellers
      </a>
      <a href="#why" className={footerLinkClass}>
        About us
      </a>
      <a href="#contact" className={footerLinkClass}>
        Contact us
      </a>
    </nav>
  );
}
