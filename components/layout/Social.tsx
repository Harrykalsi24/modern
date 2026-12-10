import siteContent from "@/content/site.json";

export default function Social() {
  return (
    <nav className="footer__social gap-2 text-right pb-[1vw] grid" aria-label="Social">
      {siteContent.footer.social.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="[font:400_1rem/1.1_var(--font-display)] uppercase tracking-[.03em] [transition:color_.25s,_transform_.4s_var(--ease-out)] hover:text-[color:var(--c-clay)] hover:[transform:translate(-4px)]"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
