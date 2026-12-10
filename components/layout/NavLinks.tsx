export default function NavLinks({ subpage = false }: { subpage?: boolean }) {
  const prefix = subpage ? "/" : "";
  const linkClass =
    'py-1.5 px-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] text-[color:var(--c-cream-2)] [transition:color_.3s] relative after:content-[""] after:[transform-origin:100%] after:h-[1px] after:[transition:transform_.45s_var(--ease-out)] after:[background:currentColor] after:absolute after:bottom-0 after:left-0 after:right-0 after:[transform:scaleX(0)] hover:text-[color:var(--c-cream)] hover:after:[transform-origin:0] hover:after:[transform:scaleX(1)]';

  return (
    <nav className="nav__links gap-5.5 flex" aria-label="Primary">
      <a href={`${prefix}#top`} className={`${subpage ? "" : "is-here "}${linkClass}`}>
        Home
      </a>
      <a href={`${prefix}#arrivals`} className={linkClass}>
        Shop
      </a>
      <a href={`${prefix}#loved`} className={linkClass}>
        Best sellers
      </a>
      <a href={`${prefix}#why`} className={linkClass}>
        About us
      </a>
      <a href="#contact" className={linkClass}>
        Contact
      </a>
    </nav>
  );
}
