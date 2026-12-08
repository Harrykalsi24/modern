export default function Footer() {
  return (
    <nav className="footer__links gap-2 text-right grid" aria-label="Footer">
      <a
        href="#top"
        className="[font:400_1rem/1.1_var(--font-display)] uppercase tracking-[.03em] [transition:color_.25s,_transform_.4s_var(--ease-out)] hover:text-[color:var(--c-clay)] hover:[transform:translate(-4px)]"
      >
        Home
      </a>
      <a
        href="#arrivals"
        className="[font:400_1rem/1.1_var(--font-display)] uppercase tracking-[.03em] [transition:color_.25s,_transform_.4s_var(--ease-out)] hover:text-[color:var(--c-clay)] hover:[transform:translate(-4px)]"
      >
        New arrivals
      </a>
      <a
        href="#categories"
        className="[font:400_1rem/1.1_var(--font-display)] uppercase tracking-[.03em] [transition:color_.25s,_transform_.4s_var(--ease-out)] hover:text-[color:var(--c-clay)] hover:[transform:translate(-4px)]"
      >
        Categories
      </a>
      <a
        href="#loved"
        className="[font:400_1rem/1.1_var(--font-display)] uppercase tracking-[.03em] [transition:color_.25s,_transform_.4s_var(--ease-out)] hover:text-[color:var(--c-clay)] hover:[transform:translate(-4px)]"
      >
        Best sellers
      </a>
      <a
        href="#why"
        className="[font:400_1rem/1.1_var(--font-display)] uppercase tracking-[.03em] [transition:color_.25s,_transform_.4s_var(--ease-out)] hover:text-[color:var(--c-clay)] hover:[transform:translate(-4px)]"
      >
        About us
      </a>
      <a
        href="#contact"
        className="[font:400_1rem/1.1_var(--font-display)] uppercase tracking-[.03em] [transition:color_.25s,_transform_.4s_var(--ease-out)] hover:text-[color:var(--c-clay)] hover:[transform:translate(-4px)]"
      >
        Contact us
      </a>
    </nav>
  );
}
