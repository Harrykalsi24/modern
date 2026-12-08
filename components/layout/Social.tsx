export default function Social() {
  return (
    <nav className="footer__social gap-2 text-right pb-[1vw] grid" aria-label="Social">
      <a
        href="#contact"
        className="[font:400_1rem/1.1_var(--font-display)] uppercase tracking-[.03em] [transition:color_.25s,_transform_.4s_var(--ease-out)] hover:text-[color:var(--c-clay)] hover:[transform:translate(-4px)]"
      >
        Instagram
      </a>
      <a
        href="#contact"
        className="[font:400_1rem/1.1_var(--font-display)] uppercase tracking-[.03em] [transition:color_.25s,_transform_.4s_var(--ease-out)] hover:text-[color:var(--c-clay)] hover:[transform:translate(-4px)]"
      >
        WhatsApp
      </a>
      <a
        href="#contact"
        className="[font:400_1rem/1.1_var(--font-display)] uppercase tracking-[.03em] [transition:color_.25s,_transform_.4s_var(--ease-out)] hover:text-[color:var(--c-clay)] hover:[transform:translate(-4px)]"
      >
        Directions
      </a>
    </nav>
  );
}
