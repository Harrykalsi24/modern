(() => {
  const p = document.querySelector(".cc-preview-pill");
  if (!p) {
    return;
  }
  const fit = () => {
    p.style.removeProperty("--cc-lift");
    const a = p.getBoundingClientRect();
    const h = innerHeight;
    let top = h;
    for (const el of document.body.querySelectorAll("*")) {
      if (el === p || p.contains(el)) {
        continue;
      }
      const s = getComputedStyle(el);
      if (s.position !== "fixed" && s.position !== "sticky" || s.display === "none" || s.visibility === "hidden" || s.opacity === "0") {
        continue;
      }
      const r = el.getBoundingClientRect();
      if (r.height && r.height < 200 && r.top > h / 2 && r.bottom >= h - 40 && r.left < a.right && r.right > a.left) {
        top = Math.min(top, r.top);
      }
    }
    if (top < h) {
      p.style.setProperty("--cc-lift", h - top + 10 + "px");
    }
  };
  addEventListener("load", () => {
    fit();
    setTimeout(fit, 1500);
  });
  addEventListener("resize", fit);
})();