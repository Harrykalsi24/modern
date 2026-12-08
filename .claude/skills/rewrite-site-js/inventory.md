# The site's scripts

Everything https://demo.codeandchill.store/norda/ runs that is the site's own code (libraries such as GSAP,
jQuery or Lenis and analytics are left out: use their npm packages, and don't
rebuild tracking). The readable copies are in `.livery-build/handoff/original/`; none of
them runs in this project. Rebuild what each one does, in this order: scripts that
touch the page first, smallest first; code nothing on the page refers to last.

Classes and ids are read from each script's code and kept only when the page's
markup has them, so they are what the rebuilt version has to find. "Switches"
are state classes the script adds or removes (`is-open`, `active`…): the CSS
for those states is still in the project, so adding the same class gives the
same look.

Keep the **Status** column up to date as you work: `todo`, `rebuilt in <file>`,
`not needed (<why>)`, or `stuck (<what differs>)`.

| # | Script | From | Lines | Libraries | Draws with | Used in | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `inline-1.js` | inline script 1 on the page | 4 | - | - | - | rebuilt in `components/interactions/DocumentClasses.tsx` |
| 2 | `inline-3.js` | inline script 3 on the page | 33 | - | - | `page.tsx`, `Nav.tsx` | not needed (template preview pill removed) |
| 3 | `inline-2.js` | inline script 2 on the page | 196 | - | - | `page.tsx` | not needed (iframe preview host bridge) |
| 4 | `norda/assets/index-DIo1gln0.js` | a file of the site | 10597 | GSAP, ScrollTrigger, Lenis, jQuery | - | `page.tsx`, `ArrivalsSection.tsx`, `CategoriesSection.tsx`, `CtaSection.tsx` +8 | rebuilt in `components/interactions/{PageRuntime,NavBehavior,HeroExperience,TickerMarquee,ArrivalsAndCart,CategoriesMotion,LovedReveal,ImmersePin,WhyMotion,ReviewsReveal,CtaMotion,FooterReveal}.tsx` |

## 1. inline-1.js

- Code: `.livery-build/handoff/original/inline-1.js` (inline script 1 on the page, 4 lines)
- Classes it looks up: none
- Classes it switches: `js`, `coarse`
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 2. inline-3.js

- Code: `.livery-build/handoff/original/inline-3.js` (inline script 3 on the page, 33 lines)
- Classes it looks up: `cc-preview-pill`
- Classes it switches: `--cc-lift`, `fixed`, `sticky`, `hidden`
- Ids: none
- Events and timing: `load`, `resize`, `(timers)`
- Libraries: none
- Elements in: `app/(home)/page.tsx`, `components/layout/Nav.tsx`
- Measured on the live site (`.livery-build/recordings/`): hover/click states of `cc-preview-pill`

## 3. inline-2.js

- Code: `.livery-build/handoff/original/inline-2.js` (inline script 2 on the page, 196 lines)
- Classes it looks up: `cc-preview-pill`
- Classes it switches: `cc-framed`, `aria-current`
- Ids: none
- Events and timing: `popstate`, `hashchange`, `message`, `(timers)`
- Libraries: none
- Elements in: `app/(home)/page.tsx`
- Measured on the live site (`.livery-build/recordings/`): hover/click states of `cc-preview-pill`

## 4. norda/assets/index-DIo1gln0.js

- Code: `.livery-build/handoff/original/norda/assets/index-DIo1gln0.js` (a file of the site, 10597 lines)
- Classes it looks up: `ticker`, `hero__title`, `line`, `nav__burger`, `nav__links`, `hero__slot`, `hero__floor`, `hero__tag`, `hero__tag-name`, `hero__tag-price`, `hero`, `product__media`, `product`, `ticker__row`, `hero__sub`, `hero__copy`, `btn`, `proof`, `hero__fly`, `hero__panel`, `hero__stage`, `rail`, `head`, `products`, `cats__row`, `lcard__mask`, `lcard__media`, `lcard__badge`, `lcard__cap`, `loved`, `perks`, `why__media`, `why__big`, `why__small`, `quote`, `quote__mark`, `quotes`, `cta__bg`, `cta`, `cta__card`
- Classes it switches: `pin-spacer`, `is-loaded`, `has-img`, `lenis`, `is-open`, `is-solid`, `is-here`, `is-on`, `has-items`, `fly`, `is-in`, `pin-h`, `--`, `hidden`, `fixed`, `visible`, `aria-expanded`, `aria-selected`, `--draw`
- Ids: `top`
- Events and timing: `change`, `matchMediaInit`, `matchMediaRevert`, `matchMedia`, `DOMContentLoaded`, `refresh`, `resize`, `wheel`, `touchstart`, `touchmove`, `touchend`, `scroll`, `scrollend`, `click`, `pointerdown`
- Libraries: GSAP, ScrollTrigger, Lenis, jQuery
- Elements in: `app/(home)/page.tsx`, `components/home/ArrivalsSection.tsx`, `components/home/CategoriesSection.tsx`, `components/home/CtaSection.tsx`, `components/home/LovedPiecesTrustedbySection.tsx`, `components/home/LovedSection.tsx`, `components/home/MadeToBeLivedInSection.tsx`, `components/home/MainContentSection.tsx`, `components/home/TopSection.tsx`, `components/home/WhySection.tsx`, `components/layout/FooterBottom.tsx`, `components/layout/FooterTop.tsx`
- Measured on the live site (`.livery-build/recordings/`): motion of `hero__panel`, `hero__sub`, `proof`, `hero__fly`, `hero__floor`, `hero__tag`, `lcard__media`, `why__big`
