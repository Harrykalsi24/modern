# What the original page does, measured

The export played https://demo.codeandchill.store/norda/ in headless Chrome while exporting it and recorded what
its scripts do. These are measurements, not guesses from the code: a rewrite
that reproduces them behaves like the site. Elements are named by class (the
markup keeps the site's classes).

- [motion.json](motion.json): 21 elements that move (7 time, 9 scroll, 4 view, 1 loop). Each is one of:
  - `time`: values at `times` (seconds after load);
  - `view`: an entrance that plays once when the element comes into view (`times` from that moment);
  - `loop`: between `from` and `to` every `duration` seconds (`mirror`: back and forth);
  - `scroll`: values at `scrollY` positions (pixels).
  Values: `opacity`, `x`/`y` (px), `scale`, `rotate` (deg), and others the element changed.
- [gsap.json](gsap.json): 0 GSAP tweens and timelines as GSAP ran them: `method` (to/from/fromTo),
  `targets` (selectors), `vars` (duration, ease, delay, stagger, scrollTrigger…), `startAt`, and
  `position` in the parent timeline. Recreate them with the same values.
- [web-animations.json](web-animations.json): 0 elements with Web Animations (`element.animate`):
  exact `keyframes` and `timing`; `startTime` is ms after navigation.
- [interactions.json](interactions.json): 3 hover and click states: for the element (`cls: null`)
  and the parts inside it that change, the style `from` and `to`, and the `duration` (seconds) it took to
  settle. `npm run check:motion -- --interact` plays them on the live site and the project and compares.
