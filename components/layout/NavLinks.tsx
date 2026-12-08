export default function NavLinks() {
  return (
    <nav className="nav__links gap-5.5 flex" aria-label="Primary">
      <a
        href="#top"
        className={
          'is-here py-1.5 px-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] text-[color:var(--c-cream-2)] [transition:color_.3s] relative after:content-[""] after:[transform-origin:100%] after:h-[1px] after:[transition:transform_.45s_var(--ease-out)] after:[background:currentColor] after:absolute after:bottom-0 after:left-0 after:right-0 after:[transform:scaleX(0)] hover:text-[color:var(--c-cream)] hover:after:[transform-origin:0] hover:after:[transform:scaleX(1)]'
        }
      >
        Home
      </a>
      <a
        href="#arrivals"
        className={
          'py-1.5 px-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] text-[color:var(--c-cream-2)] [transition:color_.3s] relative after:content-[""] after:[transform-origin:100%] after:h-[1px] after:[transition:transform_.45s_var(--ease-out)] after:[background:currentColor] after:absolute after:bottom-0 after:left-0 after:right-0 after:[transform:scaleX(0)] hover:text-[color:var(--c-cream)] hover:after:[transform-origin:0] hover:after:[transform:scaleX(1)]'
        }
      >
        Shop
      </a>
      <a
        href="#loved"
        className={
          'py-1.5 px-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] text-[color:var(--c-cream-2)] [transition:color_.3s] relative after:content-[""] after:[transform-origin:100%] after:h-[1px] after:[transition:transform_.45s_var(--ease-out)] after:[background:currentColor] after:absolute after:bottom-0 after:left-0 after:right-0 after:[transform:scaleX(0)] hover:text-[color:var(--c-cream)] hover:after:[transform-origin:0] hover:after:[transform:scaleX(1)]'
        }
      >
        Best sellers
      </a>
      <a
        href="#why"
        className={
          'py-1.5 px-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] text-[color:var(--c-cream-2)] [transition:color_.3s] relative after:content-[""] after:[transform-origin:100%] after:h-[1px] after:[transition:transform_.45s_var(--ease-out)] after:[background:currentColor] after:absolute after:bottom-0 after:left-0 after:right-0 after:[transform:scaleX(0)] hover:text-[color:var(--c-cream)] hover:after:[transform-origin:0] hover:after:[transform:scaleX(1)]'
        }
      >
        About us
      </a>
      <a
        href="#contact"
        className={
          'py-1.5 px-0 [font:500_var(--fs-xs)/1_var(--font-mono)] uppercase tracking-[.08em] text-[color:var(--c-cream-2)] [transition:color_.3s] relative after:content-[""] after:[transform-origin:100%] after:h-[1px] after:[transition:transform_.45s_var(--ease-out)] after:[background:currentColor] after:absolute after:bottom-0 after:left-0 after:right-0 after:[transform:scaleX(0)] hover:text-[color:var(--c-cream)] hover:after:[transform-origin:0] hover:after:[transform:scaleX(1)]'
        }
      >
        Contact
      </a>
    </nav>
  );
}
