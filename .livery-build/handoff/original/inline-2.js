var b = ["http://m-84e7994cf4.localhost:3200/_hosts/codeandchill.store"];
(() => {
  if (window.parent === window) {
    return;
  }
  const y = t => b.includes(t) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(t);
  const s = document.documentElement;
  const c = `/${location.pathname.split("/")[1] ?? ""}/`;
  let l = null;
  const u = () => {
    const t = s.dataset.theme;
    if (t === "dark" || t === "light") {
      return t;
    } else if (t === "system" || t === "auto") {
      if (matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark";
      } else {
        return "light";
      }
    } else {
      return null;
    }
  };
  const T = () => s.hasAttribute("data-theme") || m() !== null;
  const E = t => t.getClientRects().length > 0;
  const h = t => (t.getAttribute("aria-label") ?? t.getAttribute("title") ?? "").trim();
  function m() {
    for (const t of document.querySelectorAll("button, [role=\"button\"], [role=\"switch\"]")) {
      if (!t.closest(".cc-preview-pill") && !!E(t) && /\b(theme|dark|light)\b/i.test(h(t))) {
        return t;
      }
    }
    return null;
  }
  function L(t) {
    s.dataset.theme = t;
    try {
      for (let e = 0; e < localStorage.length; e++) {
        const n = localStorage.key(e);
        if (!n || !/(^|[:._-])theme$/i.test(n)) {
          continue;
        }
        const r = localStorage.getItem(n) ?? "";
        localStorage.setItem(n, r.startsWith("\"") ? JSON.stringify(t) : t);
      }
    } catch {}
  }
  function d(t, e = 2) {
    if (u() === t) {
      return;
    }
    const n = e > 0 ? m() : null;
    if (!n) {
      return L(t);
    }
    n.click();
    setTimeout(() => d(t, e - 1), 350);
  }
  function w(t) {
    if (t.target && t.target !== "_self") {
      return null;
    }
    let e;
    try {
      e = new URL(t.href, location.href);
    } catch {
      return null;
    }
    if (e.origin !== location.origin || !e.pathname.startsWith(c)) {
      return null;
    }
    if (e.pathname === location.pathname && e.search === location.search) {
      const n = e.hash.slice(1);
      if (!n || n.startsWith("/") || n.startsWith("!")) {
        return e;
      }
      try {
        if (document.getElementById(decodeURIComponent(n))) {
          return null;
        } else {
          return e;
        }
      } catch {
        return null;
      }
    }
    return e;
  }
  const S = t => t.pathname + t.search + t.hash;
  const _ = t => h(t) || (t.textContent ?? "").replace(/\s+/g, " ").replace(/\s*\d+$/, "").trim();
  function f() {
    const t = new Set();
    const e = [];
    const n = "nav, aside, header, [role=\"navigation\"]";
    for (const r of document.querySelectorAll(`:is(${n}) :is(a[href], button[data-route])`)) {
      if (r.closest(".cc-preview-pill")) {
        continue;
      }
      const i = r instanceof HTMLAnchorElement ? w(r) : null;
      const a = i ? S(i) : r.dataset.route ? `route:${r.dataset.route}` : null;
      const p = _(r).slice(0, 40);
      if (!!a && !!p && !t.has(a) && (t.add(a), e.push({
        id: a,
        label: p,
        el: r
      }), e.length === 40)) {
        break;
      }
    }
    return e;
  }
  function k() {
    if (!l) {
      return;
    }
    const t = f();
    const e = t.map(({
      id: i,
      label: a
    }) => ({
      id: i,
      label: a
    }));
    const n = location.pathname + location.search + location.hash;
    const r = t.find(i => i.id === n)?.id ?? t.find(i => i.el.getAttribute("aria-current") === "page")?.id ?? t.find(i => i.id === location.pathname)?.id ?? null;
    window.parent.postMessage({
      cc: 1,
      type: "state",
      path: n,
      current: r,
      pages: e,
      theme: u(),
      themable: T()
    }, l);
  }
  let g = 0;
  const o = () => {
    clearTimeout(g);
    g = window.setTimeout(k, 120);
  };
  function v(t) {
    const e = f().find(r => r.id === t);
    if (e) {
      return e.el.click();
    }
    if (t.startsWith("route:")) {
      return;
    }
    const n = new URL(t, location.origin);
    if (n.origin === location.origin && n.pathname.startsWith(c)) {
      location.assign(n.href);
    }
  }
  function I(t) {
    if (l) {
      return o();
    }
    l = t;
    s.classList.add("cc-framed");
    for (const e of ["pushState", "replaceState"]) {
      const n = history[e];
      history[e] = function (...r) {
        const i = n.apply(this, r);
        o();
        return i;
      };
    }
    addEventListener("popstate", o);
    addEventListener("hashchange", o);
    new MutationObserver(o).observe(s, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });
    o();
    setTimeout(o, 800);
  }
  addEventListener("message", t => {
    if (t.source !== window.parent || !y(t.origin)) {
      return;
    }
    const e = t.data;
    if (!!e && typeof e == "object" && e.cc === 1) {
      if (e.type === "hello") {
        return I(t.origin);
      }
      if (t.origin === l) {
        if (e.type === "theme" && (e.theme === "light" || e.theme === "dark")) {
          return d(e.theme);
        }
        if (e.type === "navigate" && typeof e.id == "string") {
          return v(e.id);
        }
      }
    }
  });
})();