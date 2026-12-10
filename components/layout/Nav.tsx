import Link from "next/link";
import NavLinks from "@/components/layout/NavLinks";
import W4Icon from "@/components/icons/W4Icon";
import W5Icon from "@/components/icons/W5Icon";
import W5Icon2 from "@/components/icons/W5Icon2";
import NavBehavior from "@/components/interactions/NavBehavior";
import NavSearch from "@/components/layout/NavSearch";

export default function Nav({ solid = false }: { solid?: boolean }) {
  return (
    <header
      className={`nav${solid ? " is-solid" : ""} gap-[clamp(20px,3vw,44px)] py-0 px-[var(--gutter)] z-[100] h-[var(--nav-h)] items-center [transition:background-color_.4s,box-shadow_.4s] flex fixed top-0 left-0 right-0`}
      data-nav=""
    >
      <NavBehavior solid={solid} />
      {solid ? (
        <Link
          className="logo [font:400_1.7rem/1_var(--font-display)] tracking-[.02em] text-[color:var(--c-cream)] [transition:color_.4s]"
          href="/"
          aria-label="Modern Electronics home"
        >
          MODERN
        </Link>
      ) : (
        <a
          className="logo [font:400_1.7rem/1_var(--font-display)] tracking-[.02em] text-[color:var(--c-cream)] [transition:color_.4s]"
          href="#top"
          aria-label="Modern Electronics home"
        >
          MODERN
        </a>
      )}
      <NavLinks subpage={solid} />
      <div className="nav__tools gap-1.5 items-center ml-auto flex">
        <label className="search items-center mr-2 flex relative">
          <span className="sr overflow-hidden [clip-path:inset(50%)] whitespace-nowrap w-[1px] h-[1px] absolute">
            Search
          </span>
          <NavSearch />
          <W4Icon />
        </label>
        <button
          className="icon rounded-[50%] items-center [justify-items:center] w-10 h-10 [transition:background-color_.25s] grid relative hover:[background:var(--c-line)]"
          type="button"
          aria-label="Saved items"
        >
          <W5Icon />
        </button>
        <button
          className="icon rounded-[50%] items-center [justify-items:center] w-10 h-10 [transition:background-color_.25s] grid relative hover:[background:var(--c-line)]"
          type="button"
          aria-label="Cart, 0 items"
          data-cart=""
        >
          <W5Icon2 />
          <span
            className="cart__n py-0 px-1 [background:var(--c-clay)] min-w-[17px] h-[17px] text-[color:var(--c-cream)] [font:500_.62rem/17px_var(--font-mono)] text-center rounded-[9px] absolute top-[3px] right-[1px] [transform:scale(0)]"
            data-cart-n=""
          >
            0
          </span>
        </button>
        <button
          className="nav__burger w-10 h-10 hidden relative"
          type="button"
          aria-expanded="false"
          aria-label="Open menu"
        >
          <i className="h-[1.6px] [transition:transform_.35s_var(--ease-out)] [background:currentColor] absolute left-2.5 right-2.5 top-4" />
          <i className="h-[1.6px] [transition:transform_.35s_var(--ease-out)] [background:currentColor] absolute left-2.5 right-2.5 top-[23px]" />
        </button>
      </div>
    </header>
  );
}
