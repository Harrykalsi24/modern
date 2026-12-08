(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) {
    return;
  }
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) {
    n(e);
  }
  new MutationObserver(e => {
    for (let t of e) {
      if (t.type === `childList`) {
        for (let e of t.addedNodes) {
          if (e.tagName === `LINK` && e.rel === `modulepreload`) {
            n(e);
          }
        }
      }
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function t(e) {
    let t = {};
    if (e.integrity) {
      t.integrity = e.integrity;
    }
    if (e.referrerPolicy) {
      t.referrerPolicy = e.referrerPolicy;
    }
    if (e.crossOrigin === `use-credentials`) {
      t.credentials = `include`;
    } else if (e.crossOrigin === `anonymous`) {
      t.credentials = `omit`;
    } else {
      t.credentials = `same-origin`;
    }
    return t;
  }
  function n(e) {
    if (e.ep) {
      return;
    }
    e.ep = true;
    let n = t(e);
    fetch(e.href, n);
  }
})();
function e(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function t(e, t) {
  e.prototype = Object.create(t.prototype);
  e.prototype.constructor = e;
  e.__proto__ = t;
}
var n = {
  autoSleep: 120,
  force3D: `auto`,
  nullTargetWarn: 1,
  units: {
    lineHeight: ``
  }
};
var r = {
  duration: 0.5,
  overwrite: false,
  delay: 0
};
var i;
var a;
var o;
var s = 100000000;
var c = 1 / s;
var l = Math.PI * 2;
var u = l / 4;
var d = 0;
var f = Math.sqrt;
var p = Math.cos;
var m = Math.sin;
function h(e) {
  return typeof e == `string`;
}
function g(e) {
  return typeof e == `function`;
}
function _(e) {
  return typeof e == `number`;
}
function v(e) {
  return e === undefined;
}
function y(e) {
  return typeof e == `object`;
}
function b(e) {
  return e !== false;
}
function x() {
  return typeof window < `u`;
}
function S(e) {
  return g(e) || h(e);
}
var C = typeof ArrayBuffer == `function` && ArrayBuffer.isView || function () {};
var w = Array.isArray;
var T = /random\([^)]+\)/g;
var E = /,\s*/g;
var D = /(?:-?\.?\d|\.)+/gi;
var O = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g;
var k = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g;
var A = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi;
var j = /[+-]=-?[.\d]+/;
var M = /[^,'"\[\]\s]+/gi;
var ee = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i;
var N;
var P;
var te;
var ne;
var F = {};
var re = {};
var I;
function L(e) {
  return (re = W(e, F)) && qn;
}
function ie(e, t) {
  return console.warn(`Invalid property`, e, `set to`, t, `Missing plugin? gsap.registerPlugin()`);
}
function R(e, t) {
  return !t && console.warn(e);
}
function ae(e, t) {
  return e && (F[e] = t) && re && (re[e] = t) || F;
}
function oe() {
  return 0;
}
var se = {
  suppressEvents: true,
  isStart: true,
  kill: false
};
var z = {
  suppressEvents: true,
  kill: false
};
var ce = {
  suppressEvents: true
};
var le = {};
var B = [];
var ue = {};
var de;
var fe = {};
var pe = {};
var me = 30;
var he = [];
var ge = ``;
function _e(e) {
  var t = e[0];
  var n;
  var r;
  if (!y(t) && !g(t)) {
    e = [e];
  }
  if (!(n = (t._gsap || {}).harness)) {
    for (r = he.length; r-- && !he[r].targetTest(t););
    n = he[r];
  }
  for (r = e.length; r--;) {
    if (!e[r] || !(e[r]._gsap ||= new nn(e[r], n))) {
      e.splice(r, 1);
    }
  }
  return e;
}
function ve(e) {
  return e._gsap || _e(dt(e))[0]._gsap;
}
function V(e, t, n) {
  if ((n = e[t]) && g(n)) {
    return e[t]();
  } else {
    return v(n) && e.getAttribute && e.getAttribute(t) || n;
  }
}
function ye(e, t) {
  return (e = e.split(`,`)).forEach(t) || e;
}
function H(e) {
  return Math.round(e * 100000) / 100000 || 0;
}
function be(e) {
  return Math.round(e * 10000000) / 10000000 || 0;
}
function xe(e, t) {
  var n = t.charAt(0);
  var r = parseFloat(t.substr(2));
  e = parseFloat(e);
  if (n === `+`) {
    return e + r;
  } else if (n === `-`) {
    return e - r;
  } else if (n === `*`) {
    return e * r;
  } else {
    return e / r;
  }
}
function Se(e, t) {
  for (var n = t.length, r = 0; e.indexOf(t[r]) < 0 && ++r < n;);
  return r < n;
}
function Ce() {
  var e = B.length;
  var t = B.slice(0);
  var n;
  var r;
  ue = {};
  B.length = 0;
  n = 0;
  for (; n < e; n++) {
    r = t[n];
    if (r && r._lazy) {
      r.render(r._lazy[0], r._lazy[1], true)._lazy = 0;
    }
  }
}
function we(e) {
  return !!e._initted || !!e._startAt || !!e.add;
}
function Te(e, t, n, r) {
  if (B.length && !a) {
    Ce();
  }
  e.render(t, n, r || !!a && !!(t < 0) && !!we(e));
  if (B.length && !a) {
    Ce();
  }
}
function Ee(e) {
  var t = parseFloat(e);
  if ((t || t === 0) && `${e}`.match(M).length < 2) {
    return t;
  } else if (h(e)) {
    return e.trim();
  } else {
    return e;
  }
}
function De(e) {
  return e;
}
function U(e, t) {
  for (var n in t) {
    if (!(n in e)) {
      e[n] = t[n];
    }
  }
  return e;
}
function Oe(e) {
  return function (t, n) {
    for (var r in n) {
      if (!(r in t) && (r !== `duration` || !e) && r !== `ease`) {
        t[r] = n[r];
      }
    }
  };
}
function W(e, t) {
  for (var n in t) {
    e[n] = t[n];
  }
  return e;
}
var ke = function e(t, n) {
  for (var r in n) {
    if (r !== `__proto__` && r !== `constructor` && r !== `prototype`) {
      t[r] = y(n[r]) ? e(t[r] ||= {}, n[r]) : n[r];
    }
  }
  return t;
};
function Ae(e, t) {
  var n = {};
  var r;
  for (r in e) {
    if (!(r in t)) {
      n[r] = e[r];
    }
  }
  return n;
}
function je(e) {
  var t = e.parent || N;
  var n = e.keyframes ? Oe(w(e.keyframes)) : U;
  if (b(e.inherit)) {
    while (t) {
      n(e, t.vars.defaults);
      t = t.parent || t._dp;
    }
  }
  return e;
}
function Me(e, t) {
  for (var n = e.length, r = n === t.length; r && n-- && e[n] === t[n];);
  return n < 0;
}
function Ne(e, t, n = `_first`, r = `_last`, i) {
  var a = e[r];
  var o;
  if (i) {
    for (o = t[i]; a && a[i] > o;) {
      a = a._prev;
    }
  }
  if (a) {
    t._next = a._next;
    a._next = t;
  } else {
    t._next = e[n];
    e[n] = t;
  }
  if (t._next) {
    t._next._prev = t;
  } else {
    e[r] = t;
  }
  t._prev = a;
  t.parent = t._dp = e;
  return t;
}
function Pe(e, t, n = `_first`, r = `_last`) {
  var i = t._prev;
  var a = t._next;
  if (i) {
    i._next = a;
  } else if (e[n] === t) {
    e[n] = a;
  }
  if (a) {
    a._prev = i;
  } else if (e[r] === t) {
    e[r] = i;
  }
  t._next = t._prev = t.parent = null;
}
function Fe(e, t) {
  if (e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove) {
    e.parent.remove(e);
  }
  e._act = 0;
}
function Ie(e, t) {
  if (e && (!t || t._end > e._dur || t._start < 0)) {
    for (var n = e; n;) {
      n._dirty = 1;
      n = n.parent;
    }
  }
  return e;
}
function Le(e) {
  for (var t = e.parent; t && t.parent;) {
    t._dirty = 1;
    t.totalDuration();
    t = t.parent;
  }
  return e;
}
function Re(e, t, n, r) {
  return e._startAt && (a ? e._startAt.revert(z) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(t, true, r));
}
var ze = function e(t) {
  return !t || t._ts && e(t.parent);
};
function Be(e) {
  if (e._repeat) {
    return Ve(e._tTime, e = e.duration() + e._rDelay) * e;
  } else {
    return 0;
  }
}
function Ve(e, t) {
  var n = Math.floor(e = be(e / t));
  if (e && n === e) {
    return n - 1;
  } else {
    return n;
  }
}
function He(e, t) {
  return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur);
}
function Ue(e) {
  return e._end = be(e._start + (e._tDur / Math.abs(e._ts || e._rts || c) || 0));
}
function We(e, t) {
  var n = e._dp;
  if (n && n.smoothChildTiming && e._ts) {
    e._start = be(n._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts));
    Ue(e);
    if (!n._dirty) {
      Ie(n, e);
    }
  }
  return e;
}
function Ge(e, t) {
  var n;
  if (t._time || !t._dur && t._initted || t._start < e._time && (t._dur || !t.add)) {
    n = He(e.rawTime(), t);
    if (!t._dur || at(0, t.totalDuration(), n) - t._tTime > c) {
      t.render(n, true);
    }
  }
  if (Ie(e, t)._dp && e._initted && e._time >= e._dur && e._ts) {
    if (e._dur < e.duration()) {
      for (n = e; n._dp;) {
        if (n.rawTime() >= 0) {
          n.totalTime(n._tTime);
        }
        n = n._dp;
      }
    }
    e._zTime = -c;
  }
}
function Ke(e, t, n, r) {
  if (t.parent) {
    Fe(t);
  }
  t._start = be((_(n) ? n : n || e !== N ? nt(e, n, t) : e._time) + t._delay);
  t._end = be(t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0));
  Ne(e, t, `_first`, `_last`, e._sort ? `_start` : 0);
  if (!Xe(t)) {
    e._recent = t;
  }
  if (!r) {
    Ge(e, t);
  }
  if (e._ts < 0) {
    We(e, e._tTime);
  }
  return e;
}
function qe(e, t) {
  return (F.ScrollTrigger || ie(`scrollTrigger`, t)) && F.ScrollTrigger.create(t, e);
}
function Je(e, t, n, r, i) {
  fn(e, t, i);
  if (!e._initted) {
    return 1;
  }
  if (!n && e._pt && !a && (e._dur && e.vars.lazy !== false || !e._dur && e.vars.lazy) && de !== Ut.frame) {
    B.push(e);
    e._lazy = [i, r];
    return 1;
  }
}
var Ye = function e(t) {
  var n = t.parent;
  return n && n._ts && n._initted && !n._lock && (n.rawTime() < 0 || e(n));
};
function Xe(e) {
  var t = e.data;
  return t === `isFromStart` || t === `isStart`;
}
function Ze(e, t, n, r) {
  var i = e.ratio;
  var o = t < 0 || !t && (!e._start && Ye(e) && (!!e._initted || !Xe(e)) || (e._ts < 0 || e._dp._ts < 0) && !Xe(e)) ? 0 : 1;
  var s = e._rDelay;
  var l = 0;
  var u;
  var d;
  var f;
  if (s && e._repeat) {
    l = at(0, e._tDur, t);
    d = Ve(l, s);
    if (e._yoyo && d & 1) {
      o = 1 - o;
    }
    if (d !== Ve(e._tTime, s)) {
      i = 1 - o;
      if (e.vars.repeatRefresh && e._initted) {
        e.invalidate();
      }
    }
  }
  if (o !== i || a || r || e._zTime === c || !t && e._zTime) {
    if (!e._initted && Je(e, t, r, n, l)) {
      return;
    }
    f = e._zTime;
    e._zTime = t || (n ? c : 0);
    n ||= t && !f;
    e.ratio = o;
    if (e._from) {
      o = 1 - o;
    }
    e._time = 0;
    e._tTime = l;
    u = e._pt;
    while (u) {
      u.r(o, u.d);
      u = u._next;
    }
    if (t < 0) {
      Re(e, t, n, true);
    }
    if (e._onUpdate && !n) {
      Ot(e, `onUpdate`);
    }
    if (l && e._repeat && !n && e.parent) {
      Ot(e, `onRepeat`);
    }
    if ((t >= e._tDur || t < 0) && e.ratio === o) {
      if (o) {
        Fe(e, 1);
      }
      if (!n && !a) {
        Ot(e, o ? `onComplete` : `onReverseComplete`, true);
        if (e._prom) {
          e._prom();
        }
      }
    }
  } else {
    e._zTime ||= t;
  }
}
function Qe(e, t, n) {
  var r;
  if (n > t) {
    for (r = e._first; r && r._start <= n;) {
      if (r.data === `isPause` && r._start > t) {
        return r;
      }
      r = r._next;
    }
  } else {
    for (r = e._last; r && r._start >= n;) {
      if (r.data === `isPause` && r._start < t) {
        return r;
      }
      r = r._prev;
    }
  }
}
function $e(e, t, n, r) {
  var i = e._repeat;
  var a = be(t) || 0;
  var o = e._tTime / e._tDur;
  if (o && !r) {
    e._time *= a / e._dur;
  }
  e._dur = a;
  e._tDur = i ? i < 0 ? 10000000000 : be(a * (i + 1) + e._rDelay * i) : a;
  if (o > 0 && !r) {
    We(e, e._tTime = e._tDur * o);
  }
  if (e.parent) {
    Ue(e);
  }
  if (!n) {
    Ie(e.parent, e);
  }
  return e;
}
function et(e) {
  if (e instanceof an) {
    return Ie(e);
  } else {
    return $e(e, e._dur);
  }
}
var tt = {
  _start: 0,
  endTime: oe,
  totalDuration: oe
};
var nt = function e(t, n, r) {
  var i = t.labels;
  var a = t._recent || tt;
  var o = t.duration() >= s ? a.endTime(false) : t._dur;
  var c;
  var l;
  var u;
  if (h(n) && (isNaN(n) || n in i)) {
    l = n.charAt(0);
    u = n.substr(-1) === `%`;
    c = n.indexOf(`=`);
    if (l === `<` || l === `>`) {
      if (c >= 0) {
        n = n.replace(/=/, ``);
      }
      return (l === `<` ? a._start : a.endTime(a._repeat >= 0)) + (parseFloat(n.substr(1)) || 0) * (u ? (c < 0 ? a : r).totalDuration() / 100 : 1);
    } else if (c < 0) {
      if (!(n in i)) {
        i[n] = o;
      }
      return i[n];
    } else {
      l = parseFloat(n.charAt(c - 1) + n.substr(c + 1));
      if (u && r) {
        l = l / 100 * (w(r) ? r[0] : r).totalDuration();
      }
      if (c > 1) {
        return e(t, n.substr(0, c - 1), r) + l;
      } else {
        return o + l;
      }
    }
  } else if (n == null) {
    return o;
  } else {
    return +n;
  }
};
function rt(e, t, n) {
  var r = _(t[1]);
  var i = (r ? 2 : 1) + (e < 2 ? 0 : 1);
  var a = t[i];
  var o;
  var s;
  if (r) {
    a.duration = t[1];
  }
  a.parent = n;
  if (e) {
    o = a;
    s = n;
    while (s && !(`immediateRender` in o)) {
      o = s.vars.defaults || {};
      s = b(s.vars.inherit) && s.parent;
    }
    a.immediateRender = b(o.immediateRender);
    if (e < 2) {
      a.runBackwards = 1;
    } else {
      a.startAt = t[i - 1];
    }
  }
  return new yn(t[0], a, t[i + 1]);
}
function it(e, t) {
  if (e || e === 0) {
    return t(e);
  } else {
    return t;
  }
}
function at(e, t, n) {
  if (n < e) {
    return e;
  } else if (n > t) {
    return t;
  } else {
    return n;
  }
}
function ot(e, t) {
  if (!h(e) || !(t = ee.exec(e))) {
    return ``;
  } else {
    return t[1];
  }
}
function st(e, t, n) {
  return it(n, function (n) {
    return at(e, t, n);
  });
}
var ct = [].slice;
function lt(e, t) {
  return e && y(e) && `length` in e && (!t && !e.length || e.length - 1 in e && y(e[0])) && !e.nodeType && e !== P;
}
function ut(e, t, n = []) {
  return e.forEach(function (e) {
    var r;
    if (h(e) && !t || lt(e, 1)) {
      return (r = n).push.apply(r, dt(e));
    } else {
      return n.push(e);
    }
  }) || n;
}
function dt(e, t, n) {
  if (o && !t && o.selector) {
    return o.selector(e);
  } else if (h(e) && !n && (te || !Wt())) {
    return ct.call((t || ne).querySelectorAll(e), 0);
  } else if (w(e)) {
    return ut(e, n);
  } else if (lt(e)) {
    return ct.call(e, 0);
  } else if (e) {
    return [e];
  } else {
    return [];
  }
}
function ft(e) {
  e = dt(e)[0] || R(`Invalid scope`) || {};
  return function (t) {
    var n = e.current || e.nativeElement || e;
    return dt(t, n.querySelectorAll ? n : n === e ? R(`Invalid scope`) || ne.createElement(`div`) : e);
  };
}
function pt(e) {
  return e.sort(function () {
    return 0.5 - Math.random();
  });
}
function mt(e) {
  if (g(e)) {
    return e;
  }
  var t = y(e) ? e : {
    each: e
  };
  var n = Zt(t.ease);
  var r = t.from || 0;
  var i = parseFloat(t.base) || 0;
  var a = {};
  var o = r > 0 && r < 1;
  var c = isNaN(r) || o;
  var l = t.axis;
  var u = r;
  var d = r;
  if (h(r)) {
    u = d = {
      center: 0.5,
      edges: 0.5,
      end: 1
    }[r] || 0;
  } else if (!o && c) {
    u = r[0];
    d = r[1];
  }
  return function (e, o, p) {
    var m = (p || t).length;
    var h = a[m];
    var g;
    var _;
    var v;
    var y;
    var b;
    var x;
    var S;
    var C;
    var w;
    if (!h) {
      w = t.grid === `auto` ? 0 : (t.grid || [1, s])[1];
      if (!w) {
        for (S = -s; S < (S = p[w++].getBoundingClientRect().left) && w < m;);
        if (w < m) {
          w--;
        }
      }
      h = a[m] = [];
      g = c ? Math.min(w, m) * u - 0.5 : r % w;
      _ = w === s ? 0 : c ? m * d / w - 0.5 : r / w | 0;
      S = 0;
      C = s;
      x = 0;
      for (; x < m; x++) {
        v = x % w - g;
        y = _ - (x / w | 0);
        h[x] = b = l ? Math.abs(l === `y` ? y : v) : f(v * v + y * y);
        if (b > S) {
          S = b;
        }
        if (b < C) {
          C = b;
        }
      }
      if (r === `random`) {
        pt(h);
      }
      h.max = S - C;
      h.min = C;
      h.v = m = (parseFloat(t.amount) || parseFloat(t.each) * (w > m ? m - 1 : l ? l === `y` ? m / w : w : Math.max(w, m / w)) || 0) * (r === `edges` ? -1 : 1);
      h.b = m < 0 ? i - m : i;
      h.u = ot(t.amount || t.each) || 0;
      n = n && m < 0 ? Xt(n) : n;
    }
    m = (h[e] - h.min) / h.max || 0;
    return be(h.b + (n ? n(m) : m) * h.v) + h.u;
  };
}
function ht(e) {
  var t = 10 ** (`${e}`.split(`.`)[1] || ``).length;
  return function (n) {
    var r = be(Math.round(parseFloat(n) / e) * e * t);
    return (r - r % 1) / t + (_(n) ? 0 : ot(n));
  };
}
function gt(e, t) {
  var n = w(e);
  var r;
  var i;
  if (!n && y(e)) {
    r = n = e.radius || s;
    if (e.values) {
      e = dt(e.values);
      if (i = !_(e[0])) {
        r *= r;
      }
    } else {
      e = ht(e.increment);
    }
  }
  return it(t, n ? g(e) ? function (t) {
    i = e(t);
    if (Math.abs(i - t) <= r) {
      return i;
    } else {
      return t;
    }
  } : function (t) {
    var n = parseFloat(i ? t.x : t);
    var a = parseFloat(i ? t.y : 0);
    for (var o = s, c = 0, l = e.length, u, d; l--;) {
      if (i) {
        u = e[l].x - n;
        d = e[l].y - a;
        u = u * u + d * d;
      } else {
        u = Math.abs(e[l] - n);
      }
      if (u < o) {
        o = u;
        c = l;
      }
    }
    c = !r || o <= r ? e[c] : t;
    if (i || c === t || _(t)) {
      return c;
    } else {
      return c + ot(t);
    }
  } : ht(e));
}
function _t(e, t, n, r) {
  return it(w(e) ? !t : n === true ? !!(n = 0) : !r, function () {
    if (w(e)) {
      return e[~~(Math.random() * e.length)];
    } else {
      return (n ||= 0.00001) && (r = n < 1 ? 10 ** (`${n}`.length - 2) : 1) && Math.floor(Math.round((e - n / 2 + Math.random() * (t - e + n * 0.99)) / n) * n * r) / r;
    }
  });
}
function vt() {
  var e = [...arguments];
  return function (t) {
    return e.reduce(function (e, t) {
      return t(e);
    }, t);
  };
}
function yt(e, t) {
  return function (n) {
    return e(parseFloat(n)) + (t || ot(n));
  };
}
function bt(e, t, n) {
  return Tt(e, t, 0, 1, n);
}
function xt(e, t, n) {
  return it(n, function (n) {
    return e[~~t(n)];
  });
}
var St = function e(t, n, r) {
  var i = n - t;
  if (w(t)) {
    return xt(t, e(0, t.length), n);
  } else {
    return it(r, function (e) {
      return (i + (e - t) % i) % i + t;
    });
  }
};
var Ct = function e(t, n, r) {
  var i = n - t;
  var a = i * 2;
  if (w(t)) {
    return xt(t, e(0, t.length - 1), n);
  } else {
    return it(r, function (e) {
      e = (a + (e - t) % a) % a || 0;
      return t + (e > i ? a - e : e);
    });
  }
};
function wt(e) {
  return e.replace(T, function (e) {
    var t = e.indexOf(`[`) + 1;
    var n = e.substring(t || 7, t ? e.indexOf(`]`) : e.length - 1).split(E);
    return _t(t ? n : +n[0], t ? 0 : +n[1], +n[2] || 0.00001);
  });
}
function Tt(e, t, n, r, i) {
  var a = t - e;
  var o = r - n;
  return it(i, function (t) {
    return n + ((t - e) / a * o || 0);
  });
}
var Et = function e(t, n, r, i) {
  var a = isNaN(t + n) ? 0 : function (e) {
    return (1 - e) * t + e * n;
  };
  if (!a) {
    var o = h(t);
    var s = {};
    var c;
    var l;
    var u;
    var d;
    var f;
    if (r === true && (i = 1)) {
      r = null;
    }
    if (o) {
      t = {
        p: t
      };
      n = {
        p: n
      };
    } else if (w(t) && !w(n)) {
      u = [];
      d = t.length;
      f = d - 2;
      l = 1;
      for (; l < d; l++) {
        u.push(e(t[l - 1], t[l]));
      }
      d--;
      a = function (e) {
        e *= d;
        var t = Math.min(f, ~~e);
        return u[t](e - t);
      };
      r = n;
    } else if (!i) {
      t = W(w(t) ? [] : {}, t);
    }
    if (!u) {
      for (c in n) {
        sn.call(s, t, c, `get`, n[c]);
      }
      a = function (e) {
        return On(e, s) || (o ? t.p : t);
      };
    }
  }
  return it(r, a);
};
function Dt(e, t, n) {
  var r = e.labels;
  var i = s;
  var a;
  var o;
  var c;
  for (a in r) {
    o = r[a] - t;
    if (o < 0 == !!n && o && i > (o = Math.abs(o))) {
      c = a;
      i = o;
    }
  }
  return c;
}
function Ot(e, t, n) {
  var r = e.vars;
  var i = r[t];
  var a = o;
  var s = e._ctx;
  var c;
  var l;
  var u;
  if (i) {
    c = r[`${t}Params`];
    l = r.callbackScope || e;
    if (n && B.length) {
      Ce();
    }
    if (s) {
      o = s;
    }
    u = c ? i.apply(l, c) : i.call(l);
    o = a;
    return u;
  }
}
function kt(e) {
  Fe(e);
  if (e.scrollTrigger) {
    e.scrollTrigger.kill(!!a);
  }
  if (e.progress() < 1) {
    Ot(e, `onInterrupt`);
  }
  return e;
}
var At;
var jt = [];
function Mt(e) {
  if (e) {
    e = !e.name && e.default || e;
    if (x() || e.headless) {
      var t = e.name;
      var n = g(e);
      var r = t && !n && e.init ? function () {
        this._props = [];
      } : e;
      var i = {
        init: oe,
        render: On,
        add: sn,
        kill: An,
        modifier: kn,
        rawVars: 0
      };
      var a = {
        targetTest: 0,
        get: 0,
        getSetter: wn,
        aliases: {},
        register: 0
      };
      Wt();
      if (e !== r) {
        if (fe[t]) {
          return;
        }
        U(r, U(Ae(e, i), a));
        W(r.prototype, W(i, Ae(e, a)));
        fe[r.prop = t] = r;
        if (e.targetTest) {
          he.push(r);
          le[t] = 1;
        }
        t = `${t === `css` ? `CSS` : t.charAt(0).toUpperCase() + t.substr(1)}Plugin`;
      }
      ae(t, r);
      if (e.register) {
        e.register(qn, r, Nn);
      }
    } else {
      jt.push(e);
    }
  }
}
var Nt = 255;
var Pt = {
  aqua: [0, Nt, Nt],
  lime: [0, Nt, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Nt],
  navy: [0, 0, 128],
  white: [Nt, Nt, Nt],
  olive: [128, 128, 0],
  yellow: [Nt, Nt, 0],
  orange: [Nt, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Nt, 0, 0],
  pink: [Nt, 192, 203],
  cyan: [0, Nt, Nt],
  transparent: [Nt, Nt, Nt, 0]
};
function Ft(e, t, n) {
  e += e < 0 ? 1 : e > 1 ? -1 : 0;
  return (e * 6 < 1 ? t + (n - t) * e * 6 : e < 0.5 ? n : e * 3 < 2 ? t + (n - t) * (2 / 3 - e) * 6 : t) * Nt + 0.5 | 0;
}
function It(e, t, n) {
  var r = e ? _(e) ? [e >> 16, e >> 8 & Nt, e & Nt] : 0 : Pt.black;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  var d;
  var f;
  var p;
  if (!r) {
    if (e.substr(-1) === `,`) {
      e = e.substr(0, e.length - 1);
    }
    if (Pt[e]) {
      r = Pt[e];
    } else if (e.charAt(0) === `#`) {
      if (e.length < 6) {
        i = e.charAt(1);
        a = e.charAt(2);
        o = e.charAt(3);
        e = `#${i}${i}${a}${a}${o}${o}${e.length === 5 ? e.charAt(4) + e.charAt(4) : ``}`;
      }
      if (e.length === 9) {
        r = parseInt(e.substr(1, 6), 16);
        return [r >> 16, r >> 8 & Nt, r & Nt, parseInt(e.substr(7), 16) / 255];
      }
      e = parseInt(e.substr(1), 16);
      r = [e >> 16, e >> 8 & Nt, e & Nt];
    } else if (e.substr(0, 3) === `hsl`) {
      r = p = e.match(D);
      if (!t) {
        s = r[0] % 360 / 360;
        c = r[1] / 100;
        l = r[2] / 100;
        a = l <= 0.5 ? l * (c + 1) : l + c - l * c;
        i = l * 2 - a;
        if (r.length > 3) {
          r[3] *= 1;
        }
        r[0] = Ft(s + 1 / 3, i, a);
        r[1] = Ft(s, i, a);
        r[2] = Ft(s - 1 / 3, i, a);
      } else if (~e.indexOf(`=`)) {
        r = e.match(O);
        if (n && r.length < 4) {
          r[3] = 1;
        }
        return r;
      }
    } else {
      r = e.match(D) || Pt.transparent;
    }
    r = r.map(Number);
  }
  if (t && !p) {
    i = r[0] / Nt;
    a = r[1] / Nt;
    o = r[2] / Nt;
    u = Math.max(i, a, o);
    d = Math.min(i, a, o);
    l = (u + d) / 2;
    if (u === d) {
      s = c = 0;
    } else {
      f = u - d;
      c = l > 0.5 ? f / (2 - u - d) : f / (u + d);
      s = u === i ? (a - o) / f + (a < o ? 6 : 0) : u === a ? (o - i) / f + 2 : (i - a) / f + 4;
      s *= 60;
    }
    r[0] = ~~(s + 0.5);
    r[1] = ~~(c * 100 + 0.5);
    r[2] = ~~(l * 100 + 0.5);
  }
  if (n && r.length < 4) {
    r[3] = 1;
  }
  return r;
}
function Lt(e) {
  var t = [];
  var n = [];
  var r = -1;
  e.split(zt).forEach(function (e) {
    var i = e.match(k) || [];
    t.push.apply(t, i);
    n.push(r += i.length + 1);
  });
  t.c = n;
  return t;
}
function Rt(e, t, n) {
  var r = ``;
  var i = (e + r).match(zt);
  var a = t ? `hsla(` : `rgba(`;
  var o = 0;
  var s;
  var c;
  var l;
  var u;
  if (!i) {
    return e;
  }
  i = i.map(function (e) {
    return (e = It(e, t, 1)) && `${a + (t ? `${e[0]},${e[1]}%,${e[2]}%,${e[3]}` : e.join(`,`))})`;
  });
  if (n && (l = Lt(e), s = n.c, s.join(r) !== l.c.join(r))) {
    c = e.replace(zt, `1`).split(k);
    u = c.length - 1;
    for (; o < u; o++) {
      r += c[o] + (~s.indexOf(o) ? i.shift() || `${a}0,0,0,0)` : (l.length ? l : i.length ? i : n).shift());
    }
  }
  if (!c) {
    c = e.split(zt);
    u = c.length - 1;
    for (; o < u; o++) {
      r += c[o] + i[o];
    }
  }
  return r + c[u];
}
var zt = function () {
  var e = `(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`;
  var t;
  for (t in Pt) {
    e += `|${t}\\b`;
  }
  return RegExp(`${e})`, `gi`);
}();
var Bt = /hsl[a]?\(/;
function Vt(e) {
  var t = e.join(` `);
  var n;
  zt.lastIndex = 0;
  if (zt.test(t)) {
    n = Bt.test(t);
    e[1] = Rt(e[1], n);
    e[0] = Rt(e[0], n, Lt(e[1]));
    return true;
  }
}
var Ht;
var Ut = function () {
  var e = Date.now;
  var t = 500;
  var n = 33;
  var r = e();
  var i = r;
  var a = 1000 / 240;
  var o = a;
  var s = [];
  var c;
  var l;
  var u;
  var d;
  var f;
  var p;
  var m = function u(m) {
    var h = e() - i;
    var g = m === true;
    var _;
    var v;
    var y;
    var b;
    if (h > t || h < 0) {
      r += h - n;
    }
    i += h;
    y = i - r;
    _ = y - o;
    if (_ > 0 || g) {
      b = ++d.frame;
      f = y - d.time * 1000;
      d.time = y /= 1000;
      o += _ + (_ >= a ? 4 : a - _);
      v = 1;
    }
    if (!g) {
      c = l(u);
    }
    if (v) {
      for (p = 0; p < s.length; p++) {
        s[p](y, f, b, m);
      }
    }
  };
  d = {
    time: 0,
    frame: 0,
    tick: function () {
      m(true);
    },
    deltaRatio: function (e) {
      return f / (1000 / (e || 60));
    },
    wake: function () {
      if (I) {
        if (!te && x()) {
          P = te = window;
          ne = P.document || {};
          F.gsap = qn;
          (P.gsapVersions ||= []).push(qn.version);
          L(re || P.GreenSockGlobals || !P.gsap && P || {});
          jt.forEach(Mt);
        }
        u = typeof requestAnimationFrame < `u` && requestAnimationFrame;
        if (c) {
          d.sleep();
        }
        l = u || function (e) {
          return setTimeout(e, o - d.time * 1000 + 1 | 0);
        };
        Ht = 1;
        m(2);
      }
    },
    sleep: function () {
      (u ? cancelAnimationFrame : clearTimeout)(c);
      Ht = 0;
      l = oe;
    },
    lagSmoothing: function (e, r) {
      t = e || Infinity;
      n = Math.min(r || 33, t);
    },
    fps: function (e) {
      a = 1000 / (e || 240);
      o = d.time * 1000 + a;
    },
    add: function (e, t, n) {
      var r = t ? function (t, n, i, a) {
        e(t, n, i, a);
        d.remove(r);
      } : e;
      d.remove(e);
      s[n ? `unshift` : `push`](r);
      Wt();
      return r;
    },
    remove: function (e, t) {
      if (~(t = s.indexOf(e)) && s.splice(t, 1) && p >= t) {
        p--;
      }
    },
    _listeners: s
  };
  return d;
}();
function Wt() {
  return !Ht && Ut.wake();
}
var G = {};
var Gt = /^[\d.\-M][\d.\-,\s]/;
var Kt = /["']/g;
function qt(e) {
  var t = {};
  var n = e.substr(1, e.length - 3).split(`:`);
  var r = n[0];
  for (var i = 1, a = n.length, o, s, c; i < a; i++) {
    s = n[i];
    o = i === a - 1 ? s.length : s.lastIndexOf(`,`);
    c = s.substr(0, o);
    t[r] = isNaN(c) ? c.replace(Kt, ``).trim() : +c;
    r = s.substr(o + 1).trim();
  }
  return t;
}
function Jt(e) {
  var t = e.indexOf(`(`) + 1;
  var n = e.indexOf(`)`);
  var r = e.indexOf(`(`, t);
  return e.substring(t, ~r && r < n ? e.indexOf(`)`, n + 1) : n);
}
function Yt(e) {
  var t = `${e}`.split(`(`);
  var n = G[t[0]];
  if (n && t.length > 1 && n.config) {
    return n.config.apply(null, ~e.indexOf(`{`) ? [qt(t[1])] : Jt(e).split(`,`).map(Ee));
  } else if (G._CE && Gt.test(e)) {
    return G._CE(``, e);
  } else {
    return n;
  }
}
function Xt(e) {
  return function (t) {
    return 1 - e(1 - t);
  };
}
function Zt(e, t) {
  return e && (g(e) ? e : G[e] || Yt(e)) || t;
}
function Qt(e, t, n = function (e) {
  return 1 - t(1 - e);
}, r = function (e) {
  if (e < 0.5) {
    return t(e * 2) / 2;
  } else {
    return 1 - t((1 - e) * 2) / 2;
  }
}) {
  var i = {
    easeIn: t,
    easeOut: n,
    easeInOut: r
  };
  var a;
  ye(e, function (e) {
    G[e] = F[e] = i;
    G[a = e.toLowerCase()] = n;
    for (var t in i) {
      G[a + (t === `easeIn` ? `.in` : t === `easeOut` ? `.out` : `.inOut`)] = G[`${e}.${t}`] = i[t];
    }
  });
  return i;
}
function $t(e) {
  return function (t) {
    if (t < 0.5) {
      return (1 - e(1 - t * 2)) / 2;
    } else {
      return 0.5 + e((t - 0.5) * 2) / 2;
    }
  };
}
var en = function e(t, n, r) {
  var i = n >= 1 ? n : 1;
  var a = (r || (t ? 0.3 : 0.45)) / (n < 1 ? n : 1);
  var o = a / l * (Math.asin(1 / i) || 0);
  function s(e) {
    if (e === 1) {
      return 1;
    } else {
      return i * 2 ** (e * -10) * m((e - o) * a) + 1;
    }
  }
  var c = t === `out` ? s : t === `in` ? function (e) {
    return 1 - s(1 - e);
  } : $t(s);
  a = l / a;
  c.config = function (n, r) {
    return e(t, n, r);
  };
  return c;
};
var tn = function e(t, n = 1.70158) {
  function r(e) {
    if (e) {
      return --e * e * ((n + 1) * e + n) + 1;
    } else {
      return 0;
    }
  }
  var i = t === `out` ? r : t === `in` ? function (e) {
    return 1 - r(1 - e);
  } : $t(r);
  i.config = function (n) {
    return e(t, n);
  };
  return i;
};
ye(`Linear,Quad,Cubic,Quart,Quint,Strong`, function (e, t) {
  var n = t < 5 ? t + 1 : t;
  Qt(`${e},Power${n - 1}`, t ? function (e) {
    return e ** +n;
  } : function (e) {
    return e;
  }, function (e) {
    return 1 - (1 - e) ** n;
  }, function (e) {
    if (e < 0.5) {
      return (e * 2) ** n / 2;
    } else {
      return 1 - ((1 - e) * 2) ** n / 2;
    }
  });
});
G.Linear.easeNone = G.none = G.Linear.easeIn;
Qt(`Elastic`, en(`in`), en(`out`), en());
(function (e, t) {
  var n = 1 / t;
  var r = n * 2;
  var i = n * 2.5;
  function a(a) {
    if (a < n) {
      return e * a * a;
    } else if (a < r) {
      return e * (a - 1.5 / t) ** 2 + 0.75;
    } else if (a < i) {
      return e * (a -= 2.25 / t) * a + 0.9375;
    } else {
      return e * (a - 2.625 / t) ** 2 + 0.984375;
    }
  }
  Qt(`Bounce`, function (e) {
    return 1 - a(1 - e);
  }, a);
})(7.5625, 2.75);
Qt(`Expo`, function (e) {
  return 2 ** ((e - 1) * 10) * e + e * e * e * e * e * e * (1 - e);
});
Qt(`Circ`, function (e) {
  return -(f(1 - e * e) - 1);
});
Qt(`Sine`, function (e) {
  if (e === 1) {
    return 1;
  } else {
    return -p(e * u) + 1;
  }
});
Qt(`Back`, tn(`in`), tn(`out`), tn());
G.SteppedEase = G.steps = F.SteppedEase = {
  config: function (e = 1, t) {
    var n = 1 / e;
    var r = e + +!t;
    var i = +!!t;
    var a = 1 - c;
    return function (e) {
      return ((r * at(0, a, e) | 0) + i) * n;
    };
  }
};
r.ease = G[`quad.out`];
ye(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`, function (e) {
  return ge += `${e},${e}Params,`;
});
function nn(e, t) {
  this.id = d++;
  e._gsap = this;
  this.target = e;
  this.harness = t;
  this.get = t ? t.get : V;
  this.set = t ? t.getSetter : wn;
}
var rn = function () {
  function e(e) {
    this.vars = e;
    this._delay = +e.delay || 0;
    if (this._repeat = e.repeat === Infinity ? -2 : e.repeat || 0) {
      this._rDelay = e.repeatDelay || 0;
      this._yoyo = !!e.yoyo || !!e.yoyoEase;
    }
    this._ts = 1;
    $e(this, +e.duration, 1, 1);
    this.data = e.data;
    if (o) {
      this._ctx = o;
      o.data.push(this);
    }
    if (!Ht) {
      Ut.wake();
    }
  }
  var t = e.prototype;
  t.delay = function (e) {
    if (e || e === 0) {
      if (this.parent && this.parent.smoothChildTiming) {
        this.startTime(this._start + e - this._delay);
      }
      this._delay = e;
      return this;
    } else {
      return this._delay;
    }
  };
  t.duration = function (e) {
    if (arguments.length) {
      return this.totalDuration(this._repeat > 0 ? e + (e + this._rDelay) * this._repeat : e);
    } else {
      return this.totalDuration() && this._dur;
    }
  };
  t.totalDuration = function (e) {
    if (arguments.length) {
      this._dirty = 0;
      return $e(this, this._repeat < 0 ? e : (e - this._repeat * this._rDelay) / (this._repeat + 1));
    } else {
      return this._tDur;
    }
  };
  t.totalTime = function (e, t) {
    Wt();
    if (!arguments.length) {
      return this._tTime;
    }
    var n = this._dp;
    if (n && n.smoothChildTiming && this._ts) {
      We(this, e);
      if (!!n._dp && !n.parent) {
        Ge(n, this);
      }
      while (n && n.parent) {
        if (n.parent._time !== n._start + (n._ts >= 0 ? n._tTime / n._ts : (n.totalDuration() - n._tTime) / -n._ts)) {
          n.totalTime(n._tTime, true);
        }
        n = n.parent;
      }
      if (!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && e < this._tDur || this._ts < 0 && e > 0 || !this._tDur && !e)) {
        Ke(this._dp, this, this._start - this._delay);
      }
    }
    if (this._tTime !== e || !this._dur && !t || this._initted && Math.abs(this._zTime) === c || !this._initted && this._dur && e || !e && !this._initted && (this.add || this._ptLookup)) {
      if (!this._ts) {
        this._pTime = e;
      }
      Te(this, e, t);
    }
    return this;
  };
  t.time = function (e, t) {
    if (arguments.length) {
      return this.totalTime(Math.min(this.totalDuration(), e + Be(this)) % (this._dur + this._rDelay) || (e ? this._dur : 0), t);
    } else {
      return this._time;
    }
  };
  t.totalProgress = function (e, t) {
    if (arguments.length) {
      return this.totalTime(this.totalDuration() * e, t);
    } else if (this.totalDuration()) {
      return Math.min(1, this._tTime / this._tDur);
    } else if (this.rawTime() >= 0 && this._initted) {
      return 1;
    } else {
      return 0;
    }
  };
  t.progress = function (e, t) {
    if (arguments.length) {
      return this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - e : e) + Be(this), t);
    } else if (this.duration()) {
      return Math.min(1, this._time / this._dur);
    } else {
      return +(this.rawTime() > 0);
    }
  };
  t.iteration = function (e, t) {
    var n = this.duration() + this._rDelay;
    if (arguments.length) {
      return this.totalTime(this._time + (e - 1) * n, t);
    } else if (this._repeat) {
      return Ve(this._tTime, n) + 1;
    } else {
      return 1;
    }
  };
  t.timeScale = function (e, t) {
    if (!arguments.length) {
      if (this._rts === -c) {
        return 0;
      } else {
        return this._rts;
      }
    }
    if (this._rts === e) {
      return this;
    }
    var n = this.parent && this._ts ? He(this.parent._time, this) : this._tTime;
    this._rts = +e || 0;
    this._ts = this._ps || e === -c ? 0 : this._rts;
    this.totalTime(at(-Math.abs(this._delay), this.totalDuration(), n), t !== false);
    Ue(this);
    return Le(this);
  };
  t.paused = function (e) {
    if (arguments.length) {
      if (this._ps !== e) {
        this._ps = e;
        if (e) {
          this._pTime = this._tTime || Math.max(-this._delay, this.rawTime());
          this._ts = this._act = 0;
        } else {
          Wt();
          this._ts = this._rts;
          this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== c && (this._tTime -= c));
        }
      }
      return this;
    } else {
      return this._ps;
    }
  };
  t.startTime = function (e) {
    if (arguments.length) {
      this._start = be(e);
      var t = this.parent || this._dp;
      if (t && (t._sort || !this.parent)) {
        Ke(t, this, this._start - this._delay);
      }
      return this;
    }
    return this._start;
  };
  t.endTime = function (e) {
    return this._start + (b(e) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  };
  t.rawTime = function (e) {
    var t = this.parent || this._dp;
    if (t) {
      if (e && (!this._ts || this._repeat && this._time && this.totalProgress() < 1)) {
        return this._tTime % (this._dur + this._rDelay);
      } else if (this._ts) {
        return He(t.rawTime(e), this);
      } else {
        return this._tTime;
      }
    } else {
      return this._tTime;
    }
  };
  t.revert = function (e = ce) {
    var t = a;
    a = e;
    if (we(this)) {
      if (this.timeline) {
        this.timeline.revert(e);
      }
      this.totalTime(-0.01, e.suppressEvents);
    }
    if (this.data !== `nested` && e.kill !== false) {
      this.kill();
    }
    a = t;
    return this;
  };
  t.globalTime = function (e) {
    for (var t = this, n = arguments.length ? e : t.rawTime(); t;) {
      n = t._start + n / (Math.abs(t._ts) || 1);
      t = t._dp;
    }
    if (!this.parent && this._sat) {
      return this._sat.globalTime(e);
    } else {
      return n;
    }
  };
  t.repeat = function (e) {
    if (arguments.length) {
      this._repeat = e === Infinity ? -2 : e;
      return et(this);
    } else if (this._repeat === -2) {
      return Infinity;
    } else {
      return this._repeat;
    }
  };
  t.repeatDelay = function (e) {
    if (arguments.length) {
      var t = this._time;
      this._rDelay = e;
      et(this);
      if (t) {
        return this.time(t);
      } else {
        return this;
      }
    }
    return this._rDelay;
  };
  t.yoyo = function (e) {
    if (arguments.length) {
      this._yoyo = e;
      return this;
    } else {
      return this._yoyo;
    }
  };
  t.seek = function (e, t) {
    return this.totalTime(nt(this, e), b(t));
  };
  t.restart = function (e, t) {
    this.play().totalTime(e ? -this._delay : 0, b(t));
    if (!this._dur) {
      this._zTime = -c;
    }
    return this;
  };
  t.play = function (e, t) {
    if (e != null) {
      this.seek(e, t);
    }
    return this.reversed(false).paused(false);
  };
  t.reverse = function (e, t) {
    if (e != null) {
      this.seek(e || this.totalDuration(), t);
    }
    return this.reversed(true).paused(false);
  };
  t.pause = function (e, t) {
    if (e != null) {
      this.seek(e, t);
    }
    return this.paused(true);
  };
  t.resume = function () {
    return this.paused(false);
  };
  t.reversed = function (e) {
    if (arguments.length) {
      if (!!e !== this.reversed()) {
        this.timeScale(-this._rts || (e ? -c : 0));
      }
      return this;
    } else {
      return this._rts < 0;
    }
  };
  t.invalidate = function () {
    this._initted = this._act = 0;
    this._zTime = -c;
    return this;
  };
  t.isActive = function () {
    var e = this.parent || this._dp;
    var t = this._start;
    var n;
    return !e || !!this._ts && !!this._initted && !!e.isActive() && !!((n = e.rawTime(true)) >= t) && !!(n < this.endTime(true) - c);
  };
  t.eventCallback = function (e, t, n) {
    var r = this.vars;
    if (arguments.length > 1) {
      if (t) {
        r[e] = t;
        if (n) {
          r[`${e}Params`] = n;
        }
        if (e === `onUpdate`) {
          this._onUpdate = t;
        }
      } else {
        delete r[e];
      }
      return this;
    } else {
      return r[e];
    }
  };
  t.then = function (e) {
    var t = this;
    var n = t._prom;
    return new Promise(function (r) {
      var i = g(e) ? e : De;
      function a() {
        var e = t.then;
        t.then = null;
        if (n) {
          n();
        }
        if (g(i) && (i = i(t)) && (i.then || i === t)) {
          t.then = e;
        }
        r(i);
        t.then = e;
      }
      if (t._initted && t.totalProgress() === 1 && t._ts >= 0 || !t._tTime && t._ts < 0) {
        a();
      } else {
        t._prom = a;
      }
    });
  };
  t.kill = function () {
    kt(this);
  };
  return e;
}();
U(rn.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: false,
  parent: null,
  _initted: false,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -c,
  _prom: 0,
  _ps: false,
  _rts: 1
});
var an = function (r) {
  t(i, r);
  function i(t, n) {
    var i;
    if (t === undefined) {
      t = {};
    }
    i = r.call(this, t) || this;
    i.labels = {};
    i.smoothChildTiming = !!t.smoothChildTiming;
    i.autoRemoveChildren = !!t.autoRemoveChildren;
    i._sort = b(t.sortChildren);
    if (N) {
      Ke(t.parent || N, e(i), n);
    }
    if (t.reversed) {
      i.reverse();
    }
    if (t.paused) {
      i.paused(true);
    }
    if (t.scrollTrigger) {
      qe(e(i), t.scrollTrigger);
    }
    return i;
  }
  var o = i.prototype;
  o.to = function (e, t, n) {
    rt(0, arguments, this);
    return this;
  };
  o.from = function (e, t, n) {
    rt(1, arguments, this);
    return this;
  };
  o.fromTo = function (e, t, n, r) {
    rt(2, arguments, this);
    return this;
  };
  o.set = function (e, t, n) {
    t.duration = 0;
    t.parent = this;
    if (!je(t).repeatDelay) {
      t.repeat = 0;
    }
    t.immediateRender = !!t.immediateRender;
    new yn(e, t, nt(this, n), 1);
    return this;
  };
  o.call = function (e, t, n) {
    return Ke(this, yn.delayedCall(0, e, t), n);
  };
  o.staggerTo = function (e, t, n, r, i, a, o) {
    n.duration = t;
    n.stagger = n.stagger || r;
    n.onComplete = a;
    n.onCompleteParams = o;
    n.parent = this;
    new yn(e, n, nt(this, i));
    return this;
  };
  o.staggerFrom = function (e, t, n, r, i, a, o) {
    n.runBackwards = 1;
    je(n).immediateRender = b(n.immediateRender);
    return this.staggerTo(e, t, n, r, i, a, o);
  };
  o.staggerFromTo = function (e, t, n, r, i, a, o, s) {
    r.startAt = n;
    je(r).immediateRender = b(r.immediateRender);
    return this.staggerTo(e, t, r, i, a, o, s);
  };
  o.render = function (e, t, n) {
    var r = this._time;
    var i = this._dirty ? this.totalDuration() : this._tDur;
    var o = this._dur;
    var s = e <= 0 ? 0 : be(e);
    var l = this._zTime < 0 != e < 0 && (this._initted || !o);
    var u;
    var d;
    var f;
    var p;
    var m;
    var h;
    var g;
    var _;
    var v;
    var y;
    var b;
    var x;
    if (this !== N && s > i && e >= 0) {
      s = i;
    }
    if (s !== this._tTime || n || l) {
      if (r !== this._time && o) {
        s += this._time - r;
        e += this._time - r;
      }
      u = s;
      v = this._start;
      _ = this._ts;
      h = !_;
      if (l) {
        if (!o) {
          r = this._zTime;
        }
        if (e || !t) {
          this._zTime = e;
        }
      }
      if (this._repeat) {
        b = this._yoyo;
        m = o + this._rDelay;
        if (this._repeat < -1 && e < 0) {
          return this.totalTime(m * 100 + e, t, n);
        }
        u = be(s % m);
        if (s === i) {
          p = this._repeat;
          u = o;
        } else {
          y = be(s / m);
          p = ~~y;
          if (p && p === y) {
            u = o;
            p--;
          }
          if (u > o) {
            u = o;
          }
        }
        y = Ve(this._tTime, m);
        if (!r && this._tTime && y !== p && this._tTime - y * m - this._dur <= 0) {
          y = p;
        }
        if (b && p & 1) {
          u = o - u;
          x = 1;
        }
        if (p !== y && !this._lock) {
          var S = b && y & 1;
          var C = S === (b && p & 1);
          if (p < y) {
            S = !S;
          }
          r = S ? 0 : s % o ? o : s;
          this._lock = 1;
          this.render(r || (x ? 0 : be(p * m)), t, !o)._lock = 0;
          this._tTime = s;
          if (!t && this.parent) {
            Ot(this, `onRepeat`);
          }
          if (this.vars.repeatRefresh && !x) {
            this.invalidate()._lock = 1;
            y = p;
          }
          if (r && r !== this._time || h !== !this._ts || this.vars.onRepeat && !this.parent && !this._act || (o = this._dur, i = this._tDur, C && (this._lock = 2, r = S ? o : -0.0001, this.render(r, true), this.vars.repeatRefresh && !x && this.invalidate()), this._lock = 0, !this._ts && !h)) {
            return this;
          }
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2) {
        g = Qe(this, be(r), be(u));
        if (g) {
          s -= u - (u = g._start);
        }
      }
      this._tTime = s;
      this._time = u;
      this._act = !!_;
      if (!this._initted) {
        this._onUpdate = this.vars.onUpdate;
        this._initted = 1;
        this._zTime = e;
        r = 0;
      }
      if (!r && s && o && !t && !y && (Ot(this, `onStart`), this._tTime !== s)) {
        return this;
      }
      if (u >= r && e >= 0) {
        for (d = this._first; d;) {
          f = d._next;
          if ((d._act || u >= d._start) && d._ts && g !== d) {
            if (d.parent !== this) {
              return this.render(e, t, n);
            }
            d.render(d._ts > 0 ? (u - d._start) * d._ts : (d._dirty ? d.totalDuration() : d._tDur) + (u - d._start) * d._ts, t, n);
            if (u !== this._time || !this._ts && !h) {
              g = 0;
              if (f) {
                s += this._zTime = -c;
              }
              break;
            }
          }
          d = f;
        }
      } else {
        d = this._last;
        var w = e < 0 ? e : u;
        for (; d;) {
          f = d._prev;
          if ((d._act || w <= d._end) && d._ts && g !== d) {
            if (d.parent !== this) {
              return this.render(e, t, n);
            }
            d.render(d._ts > 0 ? (w - d._start) * d._ts : (d._dirty ? d.totalDuration() : d._tDur) + (w - d._start) * d._ts, t, n || a && we(d));
            if (u !== this._time || !this._ts && !h) {
              g = 0;
              if (f) {
                s += this._zTime = w ? -c : c;
              }
              break;
            }
          }
          d = f;
        }
      }
      if (g && !t && (this.pause(), g.render(u >= r ? 0 : -c)._zTime = u >= r ? 1 : -1, this._ts)) {
        this._start = v;
        Ue(this);
        return this.render(e, t, n);
      }
      if (this._onUpdate && !t) {
        Ot(this, `onUpdate`, true);
      }
      if ((s === i && this._tTime >= this.totalDuration() || !s && r) && (v === this._start || Math.abs(_) !== Math.abs(this._ts))) {
        if (!this._lock) {
          if ((e || !o) && (s === i && this._ts > 0 || !s && this._ts < 0)) {
            Fe(this, 1);
          }
          if (!t && (!(e < 0) || !!r) && (s || r || !i)) {
            Ot(this, s === i && e >= 0 ? `onComplete` : `onReverseComplete`, true);
            if (this._prom && (!(s < i) || !(this.timeScale() > 0))) {
              this._prom();
            }
          }
        }
      }
    }
    return this;
  };
  o.add = function (e, t) {
    var n = this;
    if (!_(t)) {
      t = nt(this, t, e);
    }
    if (!(e instanceof rn)) {
      if (w(e)) {
        e.forEach(function (e) {
          return n.add(e, t);
        });
        return this;
      }
      if (h(e)) {
        return this.addLabel(e, t);
      }
      if (g(e)) {
        e = yn.delayedCall(0, e);
      } else {
        return this;
      }
    }
    if (this === e) {
      return this;
    } else {
      return Ke(this, e, t);
    }
  };
  o.getChildren = function (e = true, t = true, n = true, r = -s) {
    var i = [];
    for (var a = this._first; a;) {
      if (a._start >= r) {
        if (a instanceof yn) {
          if (t) {
            i.push(a);
          }
        } else {
          if (n) {
            i.push(a);
          }
          if (e) {
            i.push.apply(i, a.getChildren(true, t, n));
          }
        }
      }
      a = a._next;
    }
    return i;
  };
  o.getById = function (e) {
    var t = this.getChildren(1, 1, 1);
    for (var n = t.length; n--;) {
      if (t[n].vars.id === e) {
        return t[n];
      }
    }
  };
  o.remove = function (e) {
    if (h(e)) {
      return this.removeLabel(e);
    } else if (g(e)) {
      return this.killTweensOf(e);
    } else {
      if (e.parent === this) {
        Pe(this, e);
      }
      if (e === this._recent) {
        this._recent = this._last;
      }
      return Ie(this);
    }
  };
  o.totalTime = function (e, t) {
    if (arguments.length) {
      this._forcing = 1;
      if (!this._dp && this._ts) {
        this._start = be(Ut.time - (this._ts > 0 ? e / this._ts : (this.totalDuration() - e) / -this._ts));
      }
      r.prototype.totalTime.call(this, e, t);
      this._forcing = 0;
      return this;
    } else {
      return this._tTime;
    }
  };
  o.addLabel = function (e, t) {
    this.labels[e] = nt(this, t);
    return this;
  };
  o.removeLabel = function (e) {
    delete this.labels[e];
    return this;
  };
  o.addPause = function (e, t, n) {
    var r = yn.delayedCall(0, t || oe, n);
    r.data = `isPause`;
    this._hasPause = 1;
    return Ke(this, r, nt(this, e));
  };
  o.removePause = function (e) {
    var t = this._first;
    for (e = nt(this, e); t;) {
      if (t._start === e && t.data === `isPause`) {
        Fe(t);
      }
      t = t._next;
    }
  };
  o.killTweensOf = function (e, t, n) {
    var r = this.getTweensOf(e, n);
    for (var i = r.length; i--;) {
      if (un !== r[i]) {
        r[i].kill(e, t);
      }
    }
    return this;
  };
  o.getTweensOf = function (e, t) {
    var n = [];
    var r = dt(e);
    for (var i = this._first, a = _(t), o; i;) {
      if (i instanceof yn) {
        if (Se(i._targets, r) && (a ? (!un || i._initted && i._ts) && i.globalTime(0) <= t && i.globalTime(i.totalDuration()) > t : !t || i.isActive())) {
          n.push(i);
        }
      } else if ((o = i.getTweensOf(r, t)).length) {
        n.push.apply(n, o);
      }
      i = i._next;
    }
    return n;
  };
  o.tweenTo = function (e, t) {
    t ||= {};
    var n = this;
    var r = nt(n, e);
    var i = t;
    var a = i.startAt;
    var o = i.onStart;
    var s = i.onStartParams;
    var l = i.immediateRender;
    var u;
    var d = yn.to(n, U({
      ease: t.ease || `none`,
      lazy: false,
      immediateRender: false,
      time: r,
      overwrite: `auto`,
      duration: t.duration || Math.abs((r - (a && `time` in a ? a.time : n._time)) / n.timeScale()) || c,
      onStart: function () {
        n.pause();
        if (!u) {
          var e = t.duration || Math.abs((r - (a && `time` in a ? a.time : n._time)) / n.timeScale());
          if (d._dur !== e) {
            $e(d, e, 0, 1).render(d._time, true, true);
          }
          u = 1;
        }
        if (o) {
          o.apply(d, s || []);
        }
      }
    }, t));
    if (l) {
      return d.render(0);
    } else {
      return d;
    }
  };
  o.tweenFromTo = function (e, t, n) {
    return this.tweenTo(t, U({
      startAt: {
        time: nt(this, e)
      }
    }, n));
  };
  o.recent = function () {
    return this._recent;
  };
  o.nextLabel = function (e = this._time) {
    return Dt(this, nt(this, e));
  };
  o.previousLabel = function (e = this._time) {
    return Dt(this, nt(this, e), 1);
  };
  o.currentLabel = function (e) {
    if (arguments.length) {
      return this.seek(e, true);
    } else {
      return this.previousLabel(this._time + c);
    }
  };
  o.shiftChildren = function (e, t, n = 0) {
    var r = this._first;
    var i = this.labels;
    var a;
    for (e = be(e); r;) {
      if (r._start >= n) {
        r._start += e;
        r._end += e;
      }
      r = r._next;
    }
    if (t) {
      for (a in i) {
        if (i[a] >= n) {
          i[a] += e;
        }
      }
    }
    return Ie(this);
  };
  o.invalidate = function (e) {
    var t = this._first;
    for (this._lock = 0; t;) {
      t.invalidate(e);
      t = t._next;
    }
    return r.prototype.invalidate.call(this, e);
  };
  o.clear = function (e = true) {
    for (var t = this._first, n; t;) {
      n = t._next;
      this.remove(t);
      t = n;
    }
    if (this._dp) {
      this._time = this._tTime = this._pTime = 0;
    }
    if (e) {
      this.labels = {};
    }
    return Ie(this);
  };
  o.totalDuration = function (e) {
    var t = 0;
    var n = this;
    var r = n._last;
    var i = s;
    var a;
    var o;
    var c;
    if (arguments.length) {
      return n.timeScale((n._repeat < 0 ? n.duration() : n.totalDuration()) / (n.reversed() ? -e : e));
    }
    if (n._dirty) {
      for (c = n.parent; r;) {
        a = r._prev;
        if (r._dirty) {
          r.totalDuration();
        }
        o = r._start;
        if (o > i && n._sort && r._ts && !n._lock) {
          n._lock = 1;
          Ke(n, r, o - r._delay, 1)._lock = 0;
        } else {
          i = o;
        }
        if (o < 0 && r._ts) {
          t -= o;
          if (!c && !n._dp || c && c.smoothChildTiming) {
            n._start += be(o / n._ts);
            n._time -= o;
            n._tTime -= o;
          }
          n.shiftChildren(-o, false, -Infinity);
          i = 0;
        }
        if (r._end > t && r._ts) {
          t = r._end;
        }
        r = a;
      }
      $e(n, n === N && n._time > t ? n._time : t, 1, 1);
      n._dirty = 0;
    }
    return n._tDur;
  };
  i.updateRoot = function (e) {
    if (N._ts) {
      Te(N, He(e, N));
      de = Ut.frame;
    }
    if (Ut.frame >= me) {
      me += n.autoSleep || 120;
      var t = N._first;
      if ((!t || !t._ts) && n.autoSleep && Ut._listeners.length < 2) {
        while (t && !t._ts) {
          t = t._next;
        }
        if (!t) {
          Ut.sleep();
        }
      }
    }
  };
  return i;
}(rn);
U(an.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
function on(e, t, n, r, i, a, o) {
  var s = new Nn(this._pt, e, t, 0, 1, Dn, null, i);
  var c = 0;
  var l = 0;
  var u;
  var d;
  var f;
  var p;
  var m;
  var h;
  var g;
  var _;
  s.b = n;
  s.e = r;
  n += ``;
  r += ``;
  if (g = ~r.indexOf(`random(`)) {
    r = wt(r);
  }
  if (a) {
    _ = [n, r];
    a(_, e, t);
    n = _[0];
    r = _[1];
  }
  d = n.match(A) || [];
  while (u = A.exec(r)) {
    p = u[0];
    m = r.substring(c, u.index);
    if (f) {
      f = (f + 1) % 5;
    } else if (m.substr(-5) === `rgba(`) {
      f = 1;
    }
    if (p !== d[l++]) {
      h = parseFloat(d[l - 1]) || 0;
      s._pt = {
        _next: s._pt,
        p: m || l === 1 ? m : `,`,
        s: h,
        c: p.charAt(1) === `=` ? xe(h, p) - h : parseFloat(p) - h,
        m: f && f < 4 ? Math.round : 0
      };
      c = A.lastIndex;
    }
  }
  s.c = c < r.length ? r.substring(c, r.length) : ``;
  s.fp = o;
  if (j.test(r) || g) {
    s.e = 0;
  }
  this._pt = s;
  return s;
}
function sn(e, t, r, i, a, o, s, c, l, u) {
  if (g(i)) {
    i = i(a || 0, e, o);
  }
  var d = e[t];
  var f = r === `get` ? g(d) ? l ? e[t.indexOf(`set`) || !g(e[`get${t.substr(3)}`]) ? t : `get${t.substr(3)}`](l) : e[t]() : d : r;
  var p = g(d) ? l ? Sn : xn : bn;
  var m;
  if (h(i)) {
    if (~i.indexOf(`random(`)) {
      i = wt(i);
    }
    if (i.charAt(1) === `=`) {
      m = xe(f, i) + (ot(f) || 0);
      if (m || m === 0) {
        i = m;
      }
    }
  }
  if (!u || f !== i || dn) {
    if (!isNaN(f * i) && i !== ``) {
      m = new Nn(this._pt, e, t, +f || 0, i - (f || 0), typeof d == `boolean` ? En : Tn, 0, p);
      if (l) {
        m.fp = l;
      }
      if (s) {
        m.modifier(s, this, e);
      }
      return this._pt = m;
    } else {
      if (!d && !(t in e)) {
        ie(t, i);
      }
      return on.call(this, e, t, f, i, p, c || n.stringFilter, l);
    }
  }
}
function cn(e, t, n, r, i) {
  if (g(e)) {
    e = gn(e, i, t, n, r);
  }
  if (!y(e) || e.style && e.nodeType || w(e) || C(e)) {
    if (h(e)) {
      return gn(e, i, t, n, r);
    } else {
      return e;
    }
  }
  var a = {};
  var o;
  for (o in e) {
    a[o] = gn(e[o], i, t, n, r);
  }
  return a;
}
function ln(e, t, n, r, i, a) {
  var o;
  var s;
  var c;
  var l;
  if (fe[e] && (o = new fe[e]()).init(i, o.rawVars ? t[e] : cn(t[e], r, i, a, n), n, r, a) !== false && (n._pt = s = new Nn(n._pt, i, e, 0, 1, o.render, o, 0, o.priority), n !== At)) {
    c = n._ptLookup[n._targets.indexOf(i)];
    l = o._props.length;
    while (l--) {
      c[o._props[l]] = s;
    }
  }
  return o;
}
var un;
var dn;
var fn = function e(t, n, o) {
  var l = t.vars;
  var u = l.ease;
  var d = l.startAt;
  var f = l.immediateRender;
  var p = l.lazy;
  var m = l.onUpdate;
  var h = l.runBackwards;
  var g = l.yoyoEase;
  var _ = l.keyframes;
  var v = l.autoRevert;
  var y = t._dur;
  var x = t._startAt;
  var S = t._targets;
  var C = t.parent;
  var w = C && C.data === `nested` ? C.vars.targets : S;
  var T = t._overwrite === `auto` && !i;
  var E = t.timeline;
  var D = l.easeReverse || g;
  var O;
  var k;
  var A;
  var j;
  var M;
  var ee;
  var P;
  var te;
  var ne;
  var F;
  var re;
  var I;
  var L;
  if (E && (!_ || !u)) {
    u = `none`;
  }
  t._ease = Zt(u, r.ease);
  t._rEase = D && (Zt(D) || t._ease);
  t._from = !E && !!l.runBackwards;
  if (t._from) {
    t.ratio = 1;
  }
  if (!E || _ && !l.stagger) {
    te = S[0] ? ve(S[0]).harness : 0;
    I = te && l[te.prop];
    O = Ae(l, le);
    if (x) {
      if (x._zTime < 0) {
        x.progress(1);
      }
      if (n < 0 && h && f && !v) {
        x.render(-1, true);
      } else {
        x.revert(h && y ? z : se);
      }
      x._lazy = 0;
    }
    if (d) {
      Fe(t._startAt = yn.set(S, U({
        data: `isStart`,
        overwrite: false,
        parent: C,
        immediateRender: true,
        lazy: !x && b(p),
        startAt: null,
        delay: 0,
        onUpdate: m && function () {
          return Ot(t, `onUpdate`);
        },
        stagger: 0
      }, d)));
      t._startAt._dp = 0;
      t._startAt._sat = t;
      if (n < 0 && (a || !f && !v)) {
        t._startAt.revert(z);
      }
      if (f && y && n <= 0 && o <= 0) {
        if (n) {
          t._zTime = n;
        }
        return;
      }
    } else if (h && y && !x) {
      if (n) {
        f = false;
      }
      A = U({
        overwrite: false,
        data: `isFromStart`,
        lazy: f && !x && b(p),
        immediateRender: f,
        stagger: 0,
        parent: C
      }, O);
      if (I) {
        A[te.prop] = I;
      }
      Fe(t._startAt = yn.set(S, A));
      t._startAt._dp = 0;
      t._startAt._sat = t;
      if (n < 0) {
        if (a) {
          t._startAt.revert(z);
        } else {
          t._startAt.render(-1, true);
        }
      }
      t._zTime = n;
      if (!f) {
        e(t._startAt, c, c);
      } else if (!n) {
        return;
      }
    }
    t._pt = t._ptCache = 0;
    p = y && b(p) || p && !y;
    k = 0;
    for (; k < S.length; k++) {
      M = S[k];
      P = M._gsap || _e(S)[k]._gsap;
      t._ptLookup[k] = F = {};
      if (ue[P.id] && B.length) {
        Ce();
      }
      re = w === S ? k : w.indexOf(M);
      if (te && (ne = new te()).init(M, I || O, t, re, w) !== false) {
        t._pt = j = new Nn(t._pt, M, ne.name, 0, 1, ne.render, ne, 0, ne.priority);
        ne._props.forEach(function (e) {
          F[e] = j;
        });
        if (ne.priority) {
          ee = 1;
        }
      }
      if (!te || I) {
        for (A in O) {
          if (fe[A] && (ne = ln(A, O, t, re, M, w))) {
            if (ne.priority) {
              ee = 1;
            }
          } else {
            F[A] = j = sn.call(t, M, A, `get`, O[A], re, w, 0, l.stringFilter);
          }
        }
      }
      if (t._op && t._op[k]) {
        t.kill(M, t._op[k]);
      }
      if (T && t._pt) {
        un = t;
        N.killTweensOf(M, F, t.globalTime(n));
        L = !t.parent;
        un = 0;
      }
      if (t._pt && p) {
        ue[P.id] = 1;
      }
    }
    if (ee) {
      Mn(t);
    }
    if (t._onInit) {
      t._onInit(t);
    }
  }
  t._onUpdate = m;
  t._initted = (!t._op || t._pt) && !L;
  if (_ && n <= 0) {
    E.render(s, true, true);
  }
};
function pn(e, t, n, r, i, a, o, s) {
  var c = (e._pt && e._ptCache || (e._ptCache = {}))[t];
  var l;
  var u;
  var d;
  var f;
  if (!c) {
    c = e._ptCache[t] = [];
    d = e._ptLookup;
    f = e._targets.length;
    while (f--) {
      l = d[f][t];
      if (l && l.d && l.d._pt) {
        for (l = l.d._pt; l && l.p !== t && l.fp !== t;) {
          l = l._next;
        }
      }
      if (!l) {
        dn = 1;
        e.vars[t] = `+=0`;
        fn(e, o);
        dn = 0;
        if (s) {
          return R(`${t} not eligible for reset. Try splitting into individual properties`);
        } else {
          return 1;
        }
      }
      c.push(l);
    }
  }
  for (f = c.length; f--;) {
    u = c[f];
    l = u._pt || u;
    l.s = (r || r === 0) && !i ? r : l.s + (r || 0) + a * l.c;
    l.c = n - l.s;
    u.e &&= H(n) + ot(u.e);
    u.b &&= l.s + ot(u.b);
  }
}
function mn(e, t) {
  var n = e[0] ? ve(e[0]).harness : 0;
  var r = n && n.aliases;
  var i;
  var a;
  var o;
  var s;
  if (!r) {
    return t;
  }
  i = W({}, t);
  for (a in r) {
    if (a in i) {
      s = r[a].split(`,`);
      o = s.length;
      while (o--) {
        i[s[o]] = i[a];
      }
    }
  }
  return i;
}
function hn(e, t, n, r) {
  var i = t.ease || r || `power1.inOut`;
  var a;
  var o;
  if (w(t)) {
    o = n[e] ||= [];
    t.forEach(function (e, n) {
      return o.push({
        t: n / (t.length - 1) * 100,
        v: e,
        e: i
      });
    });
  } else {
    for (a in t) {
      o = n[a] ||= [];
      if (a !== `ease`) {
        o.push({
          t: parseFloat(e),
          v: t[a],
          e: i
        });
      }
    }
  }
}
function gn(e, t, n, r, i) {
  if (g(e)) {
    return e.call(t, n, r, i);
  } else if (h(e) && ~e.indexOf(`random(`)) {
    return wt(e);
  } else {
    return e;
  }
}
var _n = `${ge}repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`;
var vn = {};
ye(`${_n},id,stagger,delay,duration,paused,scrollTrigger`, function (e) {
  return vn[e] = 1;
});
var yn = function (r) {
  t(o, r);
  function o(t, a, o, s) {
    var l;
    if (typeof a == `number`) {
      o.duration = a;
      a = o;
      o = null;
    }
    l = r.call(this, s ? a : je(a)) || this;
    var u = l.vars;
    var d = u.duration;
    var f = u.delay;
    var p = u.immediateRender;
    var m = u.stagger;
    var h = u.overwrite;
    var g = u.keyframes;
    var v = u.defaults;
    var x = u.scrollTrigger;
    var T = a.parent || N;
    var E = (w(t) || C(t) ? _(t[0]) : `length` in a) ? [t] : dt(t);
    var D;
    var O;
    var k;
    var A;
    var j;
    var M;
    var ee;
    var P;
    l._targets = E.length ? _e(E) : R(`GSAP target ${t} not found. http://m-84e7994cf4.localhost:3200/_hosts/gsap.com`, !n.nullTargetWarn) || [];
    l._ptLookup = [];
    l._overwrite = h;
    if (g || m || S(d) || S(f)) {
      a = l.vars;
      var te = a.easeReverse || a.yoyoEase;
      D = l.timeline = new an({
        data: `nested`,
        defaults: v || {},
        targets: T && T.data === `nested` ? T.vars.targets : E
      });
      D.kill();
      D.parent = D._dp = e(l);
      D._start = 0;
      if (m || S(d) || S(f)) {
        A = E.length;
        ee = m && mt(m);
        if (y(m)) {
          for (j in m) {
            if (~_n.indexOf(j)) {
              P ||= {};
              P[j] = m[j];
            }
          }
        }
        for (O = 0; O < A; O++) {
          k = Ae(a, vn);
          k.stagger = 0;
          if (te) {
            k.easeReverse = te;
          }
          if (P) {
            W(k, P);
          }
          M = E[O];
          k.duration = +gn(d, e(l), O, M, E);
          k.delay = (+gn(f, e(l), O, M, E) || 0) - l._delay;
          if (!m && A === 1 && k.delay) {
            l._delay = f = k.delay;
            l._start += f;
            k.delay = 0;
          }
          D.to(M, k, ee ? ee(O, M, E) : 0);
          D._ease = G.none;
        }
        if (D.duration()) {
          d = f = 0;
        } else {
          l.timeline = 0;
        }
      } else if (g) {
        je(U(D.vars.defaults, {
          ease: `none`
        }));
        D._ease = Zt(g.ease || a.ease || `none`);
        var ne = 0;
        var F;
        var re;
        var I;
        if (w(g)) {
          g.forEach(function (e) {
            return D.to(E, e, `>`);
          });
          D.duration();
        } else {
          k = {};
          for (j in g) {
            if (j !== `ease` && j !== `easeEach`) {
              hn(j, g[j], k, g.easeEach);
            }
          }
          for (j in k) {
            F = k[j].sort(function (e, t) {
              return e.t - t.t;
            });
            ne = 0;
            O = 0;
            for (; O < F.length; O++) {
              re = F[O];
              I = {
                ease: re.e,
                duration: (re.t - (O ? F[O - 1].t : 0)) / 100 * d
              };
              I[j] = re.v;
              D.to(E, I, ne);
              ne += I.duration;
            }
          }
          if (D.duration() < d) {
            D.to({}, {
              duration: d - D.duration()
            });
          }
        }
      }
      if (!d) {
        l.duration(d = D.duration());
      }
    } else {
      l.timeline = 0;
    }
    if (h === true && !i) {
      un = e(l);
      N.killTweensOf(E);
      un = 0;
    }
    Ke(T, e(l), o);
    if (a.reversed) {
      l.reverse();
    }
    if (a.paused) {
      l.paused(true);
    }
    if (p || !d && !g && l._start === be(T._time) && b(p) && ze(e(l)) && T.data !== `nested`) {
      l._tTime = -c;
      l.render(Math.max(0, -f) || 0);
    }
    if (x) {
      qe(e(l), x);
    }
    return l;
  }
  var s = o.prototype;
  s.render = function (e, t, n) {
    var r = this._time;
    var i = this._tDur;
    var a = this._dur;
    var o = e < 0;
    var s = e > i - c && !o ? i : e < c ? 0 : e;
    var l;
    var u;
    var d;
    var f;
    var p;
    var m;
    var h;
    var g;
    if (!a) {
      Ze(this, e, t, n);
    } else if (s !== this._tTime || !e || n || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== o || this._lazy) {
      l = s;
      g = this.timeline;
      if (this._repeat) {
        f = a + this._rDelay;
        if (this._repeat < -1 && o) {
          return this.totalTime(f * 100 + e, t, n);
        }
        l = be(s % f);
        if (s === i) {
          d = this._repeat;
          l = a;
        } else {
          p = be(s / f);
          d = ~~p;
          if (d && d === p) {
            l = a;
            d--;
          } else if (l > a) {
            l = a;
          }
        }
        m = this._yoyo && d & 1;
        if (m) {
          l = a - l;
        }
        p = Ve(this._tTime, f);
        if (l === r && !n && this._initted && d === p) {
          this._tTime = s;
          return this;
        }
        if (d !== p && this.vars.repeatRefresh && !m && !this._lock && l !== f && this._initted) {
          this._lock = n = 1;
          this.render(be(f * d), true).invalidate()._lock = 0;
        }
      }
      if (!this._initted) {
        if (Je(this, o ? e : l, n, t, s)) {
          this._tTime = 0;
          return this;
        }
        if (r !== this._time && (!n || !this.vars.repeatRefresh || d === p)) {
          return this;
        }
        if (a !== this._dur) {
          return this.render(e, t, n);
        }
      }
      if (this._rEase) {
        var _ = l < r;
        if (_ !== this._inv) {
          var v = _ ? r : a - r;
          this._inv = _;
          if (this._from) {
            this.ratio = 1 - this.ratio;
          }
          this._invRatio = this.ratio;
          this._invTime = r;
          this._invRecip = v ? (_ ? -1 : 1) / v : 0;
          this._invScale = _ ? -this.ratio : 1 - this.ratio;
          this._invEase = _ ? this._rEase : this._ease;
        }
        this.ratio = h = this._invRatio + this._invScale * this._invEase((l - this._invTime) * this._invRecip);
      } else {
        this.ratio = h = this._ease(l / a);
      }
      if (this._from) {
        this.ratio = h = 1 - h;
      }
      this._tTime = s;
      this._time = l;
      if (!this._act && this._ts) {
        this._act = 1;
        this._lazy = 0;
      }
      if (!r && s && !t && !p && (Ot(this, `onStart`), this._tTime !== s)) {
        return this;
      }
      for (u = this._pt; u;) {
        u.r(h, u.d);
        u = u._next;
      }
      if (!g || !g.render(e < 0 ? e : g._dur * g._ease(l / this._dur), t, n)) {
        if (this._startAt) {
          this._zTime = e;
        }
      }
      if (this._onUpdate && !t) {
        if (o) {
          Re(this, e, t, n);
        }
        Ot(this, `onUpdate`);
      }
      if (this._repeat && d !== p && this.vars.onRepeat && !t && this.parent) {
        Ot(this, `onRepeat`);
      }
      if ((s === this._tDur || !s) && this._tTime === s) {
        if (o && !this._onUpdate) {
          Re(this, e, true, true);
        }
        if ((e || !a) && (s === this._tDur && this._ts > 0 || !s && this._ts < 0)) {
          Fe(this, 1);
        }
        if (!t && (!o || !!r) && (s || r || m)) {
          Ot(this, s === i ? `onComplete` : `onReverseComplete`, true);
          if (this._prom && (!(s < i) || !(this.timeScale() > 0))) {
            this._prom();
          }
        }
      }
    }
    return this;
  };
  s.targets = function () {
    return this._targets;
  };
  s.invalidate = function (e) {
    if (!e || !this.vars.runBackwards) {
      this._startAt = 0;
    }
    this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0;
    this._ptLookup = [];
    if (this.timeline) {
      this.timeline.invalidate(e);
    }
    return r.prototype.invalidate.call(this, e);
  };
  s.resetTo = function (e, t, n, r, i) {
    if (!Ht) {
      Ut.wake();
    }
    if (!this._ts) {
      this.play();
    }
    var a = Math.min(this._dur, (this._dp._time - this._start) * this._ts);
    var o;
    if (!this._initted) {
      fn(this, a);
    }
    o = this._ease(a / this._dur);
    if (pn(this, e, t, n, r, o, a, i)) {
      return this.resetTo(e, t, n, r, 1);
    } else {
      We(this, 0);
      if (!this.parent) {
        Ne(this._dp, this, `_first`, `_last`, this._dp._sort ? `_start` : 0);
      }
      return this.render(0);
    }
  };
  s.kill = function (e, t = `all`) {
    if (!e && (!t || t === `all`)) {
      this._lazy = this._pt = 0;
      if (this.parent) {
        kt(this);
      } else if (this.scrollTrigger) {
        this.scrollTrigger.kill(!!a);
      }
      return this;
    }
    if (this.timeline) {
      var n = this.timeline.totalDuration();
      if (!this.timeline.killTweensOf(e, t, un && un.vars.overwrite !== true)._first) {
        kt(this);
      }
      if (this.parent && n !== this.timeline.totalDuration()) {
        $e(this, this._dur * this.timeline._tDur / n, 0, 1);
      }
      return this;
    }
    var r = this._targets;
    var i = e ? dt(e) : r;
    var o = this._ptLookup;
    var s = this._pt;
    var c;
    var l;
    var u;
    var d;
    var f;
    var p;
    var m;
    if ((!t || t === `all`) && Me(r, i)) {
      if (t === `all`) {
        this._pt = 0;
      }
      return kt(this);
    }
    c = this._op = this._op || [];
    if (t !== `all`) {
      if (h(t)) {
        f = {};
        ye(t, function (e) {
          return f[e] = 1;
        });
        t = f;
      }
      t = mn(r, t);
    }
    m = r.length;
    while (m--) {
      if (~i.indexOf(r[m])) {
        l = o[m];
        if (t === `all`) {
          c[m] = t;
          d = l;
          u = {};
        } else {
          u = c[m] = c[m] || {};
          d = t;
        }
        for (f in d) {
          p = l && l[f];
          if (p) {
            if (!(`kill` in p.d) || p.d.kill(f) === true) {
              Pe(this, p, `_pt`);
            }
            delete l[f];
          }
          if (u !== `all`) {
            u[f] = 1;
          }
        }
      }
    }
    if (this._initted && !this._pt && s) {
      kt(this);
    }
    return this;
  };
  o.to = function (e, t) {
    return new o(e, t, arguments[2]);
  };
  o.from = function (e, t) {
    return rt(1, arguments);
  };
  o.delayedCall = function (e, t, n, r) {
    return new o(t, 0, {
      immediateRender: false,
      lazy: false,
      overwrite: false,
      delay: e,
      onComplete: t,
      onReverseComplete: t,
      onCompleteParams: n,
      onReverseCompleteParams: n,
      callbackScope: r
    });
  };
  o.fromTo = function (e, t, n) {
    return rt(2, arguments);
  };
  o.set = function (e, t) {
    t.duration = 0;
    if (!t.repeatDelay) {
      t.repeat = 0;
    }
    return new o(e, t);
  };
  o.killTweensOf = function (e, t, n) {
    return N.killTweensOf(e, t, n);
  };
  return o;
}(rn);
U(yn.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
ye(`staggerTo,staggerFrom,staggerFromTo`, function (e) {
  yn[e] = function () {
    var t = new an();
    var n = ct.call(arguments, 0);
    n.splice(e === `staggerFromTo` ? 5 : 4, 0, 0);
    return t[e].apply(t, n);
  };
});
function bn(e, t, n) {
  return e[t] = n;
}
function xn(e, t, n) {
  return e[t](n);
}
function Sn(e, t, n, r) {
  return e[t](r.fp, n);
}
function Cn(e, t, n) {
  return e.setAttribute(t, n);
}
function wn(e, t) {
  if (g(e[t])) {
    return xn;
  } else if (v(e[t]) && e.setAttribute) {
    return Cn;
  } else {
    return bn;
  }
}
function Tn(e, t) {
  return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1000000) / 1000000, t);
}
function En(e, t) {
  return t.set(t.t, t.p, !!(t.s + t.c * e), t);
}
function Dn(e, t) {
  var n = t._pt;
  var r = ``;
  if (!e && t.b) {
    r = t.b;
  } else if (e === 1 && t.e) {
    r = t.e;
  } else {
    while (n) {
      r = n.p + (n.m ? n.m(n.s + n.c * e) : Math.round((n.s + n.c * e) * 10000) / 10000) + r;
      n = n._next;
    }
    r += t.c;
  }
  t.set(t.t, t.p, r, t);
}
function On(e, t) {
  for (var n = t._pt; n;) {
    n.r(e, n.d);
    n = n._next;
  }
}
function kn(e, t, n, r) {
  for (var i = this._pt, a; i;) {
    a = i._next;
    if (i.p === r) {
      i.modifier(e, t, n);
    }
    i = a;
  }
}
function An(e) {
  for (var t = this._pt, n, r; t;) {
    r = t._next;
    if (t.p === e && !t.op || t.op === e) {
      Pe(this, t, `_pt`);
    } else if (!t.dep) {
      n = 1;
    }
    t = r;
  }
  return !n;
}
function jn(e, t, n, r) {
  r.mSet(e, t, r.m.call(r.tween, n, r.mt), r);
}
function Mn(e) {
  for (var t = e._pt, n, r, i, a; t;) {
    n = t._next;
    r = i;
    while (r && r.pr > t.pr) {
      r = r._next;
    }
    if (t._prev = r ? r._prev : a) {
      t._prev._next = t;
    } else {
      i = t;
    }
    if (t._next = r) {
      r._prev = t;
    } else {
      a = t;
    }
    t = n;
  }
  e._pt = i;
}
var Nn = function () {
  function e(e, t, n, r, i, a, o, s, c) {
    this.t = t;
    this.s = r;
    this.c = i;
    this.p = n;
    this.r = a || Tn;
    this.d = o || this;
    this.set = s || bn;
    this.pr = c || 0;
    this._next = e;
    if (e) {
      e._prev = this;
    }
  }
  var t = e.prototype;
  t.modifier = function (e, t, n) {
    this.mSet = this.mSet || this.set;
    this.set = jn;
    this.m = e;
    this.mt = n;
    this.tween = t;
  };
  return e;
}();
ye(`${ge}parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`, function (e) {
  return le[e] = 1;
});
F.TweenMax = F.TweenLite = yn;
F.TimelineLite = F.TimelineMax = an;
N = new an({
  sortChildren: false,
  defaults: r,
  autoRemoveChildren: true,
  id: `root`,
  smoothChildTiming: true
});
n.stringFilter = Vt;
var Pn = [];
var Fn = {};
var In = [];
var Ln = 0;
var Rn = 0;
function zn(e) {
  return (Fn[e] || In).map(function (e) {
    return e();
  });
}
function Bn() {
  var e = Date.now();
  var t = [];
  if (e - Ln > 2) {
    zn(`matchMediaInit`);
    Pn.forEach(function (e) {
      var n = e.queries;
      var r = e.conditions;
      var i;
      var a;
      var o;
      var s;
      for (a in n) {
        i = P.matchMedia(n[a]).matches;
        if (i) {
          o = 1;
        }
        if (i !== r[a]) {
          r[a] = i;
          s = 1;
        }
      }
      if (s) {
        e.revert();
        if (o) {
          t.push(e);
        }
      }
    });
    zn(`matchMediaRevert`);
    t.forEach(function (e) {
      return e.onMatch(e, function (t) {
        return e.add(null, t);
      });
    });
    Ln = e;
    zn(`matchMedia`);
  }
}
var Vn = function () {
  function e(e, t) {
    this.selector = t && ft(t);
    this.data = [];
    this._r = [];
    this.isReverted = false;
    this.id = Rn++;
    if (e) {
      this.add(e);
    }
  }
  var t = e.prototype;
  t.add = function (e, t, n) {
    if (g(e)) {
      n = t;
      t = e;
      e = g;
    }
    var r = this;
    function i() {
      var e = o;
      var i = r.selector;
      var a;
      if (e && e !== r) {
        e.data.push(r);
      }
      if (n) {
        r.selector = ft(n);
      }
      o = r;
      a = t.apply(r, arguments);
      if (g(a)) {
        r._r.push(a);
      }
      o = e;
      r.selector = i;
      r.isReverted = false;
      return a;
    }
    r.last = i;
    if (e === g) {
      return i(r, function (e) {
        return r.add(null, e);
      });
    } else if (e) {
      return r[e] = i;
    } else {
      return i;
    }
  };
  t.ignore = function (e) {
    var t = o;
    o = null;
    e(this);
    o = t;
  };
  t.getTweens = function () {
    var t = [];
    this.data.forEach(function (n) {
      if (n instanceof e) {
        return t.push.apply(t, n.getTweens());
      } else {
        return n instanceof yn && (!n.parent || n.parent.data !== `nested`) && t.push(n);
      }
    });
    return t;
  };
  t.clear = function () {
    this._r.length = this.data.length = 0;
  };
  t.kill = function (e, t) {
    var n = this;
    if (e) {
      (function () {
        var t = n.getTweens();
        for (var r = n.data.length, i; r--;) {
          i = n.data[r];
          if (i.data === `isFlip`) {
            i.revert();
            i.getChildren(true, true, false).forEach(function (e) {
              return t.splice(t.indexOf(e), 1);
            });
          }
        }
        t.map(function (e) {
          return {
            g: e._dur || e._delay || e._sat && !e._sat.vars.immediateRender ? e.globalTime(0) : -Infinity,
            t: e
          };
        }).sort(function (e, t) {
          return t.g - e.g || -Infinity;
        }).forEach(function (t) {
          return t.t.revert(e);
        });
        r = n.data.length;
        while (r--) {
          i = n.data[r];
          if (i instanceof an) {
            if (i.data !== `nested`) {
              if (i.scrollTrigger) {
                i.scrollTrigger.revert();
              }
              i.kill();
            }
          } else if (!(i instanceof yn) && i.revert) {
            i.revert(e);
          }
        }
        n._r.forEach(function (t) {
          return t(e, n);
        });
        n.isReverted = true;
      })();
    } else {
      this.data.forEach(function (e) {
        return e.kill && e.kill();
      });
    }
    this.clear();
    if (t) {
      for (var r = Pn.length; r--;) {
        if (Pn[r].id === this.id) {
          Pn.splice(r, 1);
        }
      }
    }
  };
  t.revert = function (e) {
    this.kill(e || {});
  };
  return e;
}();
var Hn = function () {
  function e(e) {
    this.contexts = [];
    this.scope = e;
    if (o) {
      o.data.push(this);
    }
  }
  var t = e.prototype;
  t.add = function (e, t, n) {
    if (!y(e)) {
      e = {
        matches: e
      };
    }
    var r = new Vn(0, n || this.scope);
    var i = r.conditions = {};
    var a;
    var s;
    var c;
    if (o && !r.selector) {
      r.selector = o.selector;
    }
    this.contexts.push(r);
    t = r.add(`onMatch`, t);
    r.queries = e;
    for (s in e) {
      if (s === `all`) {
        c = 1;
      } else {
        a = P.matchMedia(e[s]);
        if (a) {
          if (Pn.indexOf(r) < 0) {
            Pn.push(r);
          }
          if (i[s] = a.matches) {
            c = 1;
          }
          if (a.addListener) {
            a.addListener(Bn);
          } else {
            a.addEventListener(`change`, Bn);
          }
        }
      }
    }
    if (c) {
      t(r, function (e) {
        return r.add(null, e);
      });
    }
    return this;
  };
  t.revert = function (e) {
    this.kill(e || {});
  };
  t.kill = function (e) {
    this.contexts.forEach(function (t) {
      return t.kill(e, true);
    });
  };
  return e;
}();
var Un = {
  registerPlugin: function () {
    [...arguments].forEach(function (e) {
      return Mt(e);
    });
  },
  timeline: function (e) {
    return new an(e);
  },
  getTweensOf: function (e, t) {
    return N.getTweensOf(e, t);
  },
  getProperty: function (e, t, n, r) {
    if (h(e)) {
      e = dt(e)[0];
    }
    var i = ve(e || {}).get;
    var a = n ? De : Ee;
    if (n === `native`) {
      n = ``;
    }
    return e && (t ? a((fe[t] && fe[t].get || i)(e, t, n, r)) : function (t, n, r) {
      return a((fe[t] && fe[t].get || i)(e, t, n, r));
    });
  },
  quickSetter: function (e, t, n) {
    e = dt(e);
    if (e.length > 1) {
      var r = e.map(function (e) {
        return qn.quickSetter(e, t, n);
      });
      var i = r.length;
      return function (e) {
        for (var t = i; t--;) {
          r[t](e);
        }
      };
    }
    e = e[0] || {};
    var a = fe[t];
    var o = ve(e);
    var s = o.harness && (o.harness.aliases || {})[t] || t;
    var c = a ? function (t) {
      var r = new a();
      At._pt = 0;
      r.init(e, n ? t + n : t, At, 0, [e]);
      r.render(1, r);
      if (At._pt) {
        On(1, At);
      }
    } : o.set(e, s);
    if (a) {
      return c;
    } else {
      return function (t) {
        return c(e, s, n ? t + n : t, o, 1);
      };
    }
  },
  quickTo: function (e, t, n) {
    var r;
    var i = qn.to(e, U((r = {}, r[t] = `+=0.1`, r.paused = true, r.stagger = 0, r), n || {}));
    function a(e, n, r) {
      return i.resetTo(t, e, n, r);
    }
    a.tween = i;
    return a;
  },
  isTweening: function (e) {
    return N.getTweensOf(e, true).length > 0;
  },
  defaults: function (e) {
    if (e && e.ease) {
      e.ease = Zt(e.ease, r.ease);
    }
    return ke(r, e || {});
  },
  config: function (e) {
    return ke(n, e || {});
  },
  registerEffect: function (e) {
    var t = e.name;
    var n = e.effect;
    var r = e.plugins;
    var i = e.defaults;
    var a = e.extendTimeline;
    (r || ``).split(`,`).forEach(function (e) {
      return e && !fe[e] && !F[e] && R(`${t} effect requires ${e} plugin.`);
    });
    pe[t] = function (e, t, r) {
      return n(dt(e), U(t || {}, i), r);
    };
    if (a) {
      an.prototype[t] = function (e, n, r) {
        return this.add(pe[t](e, y(n) ? n : (r = n) && {}, this), r);
      };
    }
  },
  registerEase: function (e, t) {
    G[e] = Zt(t);
  },
  parseEase: function (e, t) {
    if (arguments.length) {
      return Zt(e, t);
    } else {
      return G;
    }
  },
  getById: function (e) {
    return N.getById(e);
  },
  exportRoot: function (e = {}, t) {
    var n = new an(e);
    var r;
    var i;
    n.smoothChildTiming = b(e.smoothChildTiming);
    N.remove(n);
    n._dp = 0;
    n._time = n._tTime = N._time;
    r = N._first;
    while (r) {
      i = r._next;
      if (t || !!r._dur || !(r instanceof yn) || r.vars.onComplete !== r._targets[0]) {
        Ke(n, r, r._start - r._delay);
      }
      r = i;
    }
    Ke(N, n, 0);
    return n;
  },
  context: function (e, t) {
    if (e) {
      return new Vn(e, t);
    } else {
      return o;
    }
  },
  matchMedia: function (e) {
    return new Hn(e);
  },
  matchMediaRefresh: function () {
    return Pn.forEach(function (e) {
      var t = e.conditions;
      var n;
      var r;
      for (r in t) {
        if (t[r]) {
          t[r] = false;
          n = 1;
        }
      }
      if (n) {
        e.revert();
      }
    }) || Bn();
  },
  addEventListener: function (e, t) {
    var n = Fn[e] ||= [];
    if (!~n.indexOf(t)) {
      n.push(t);
    }
  },
  removeEventListener: function (e, t) {
    var n = Fn[e];
    var r = n && n.indexOf(t);
    if (r >= 0) {
      n.splice(r, 1);
    }
  },
  utils: {
    wrap: St,
    wrapYoyo: Ct,
    distribute: mt,
    random: _t,
    snap: gt,
    normalize: bt,
    getUnit: ot,
    clamp: st,
    splitColor: It,
    toArray: dt,
    selector: ft,
    mapRange: Tt,
    pipe: vt,
    unitize: yt,
    interpolate: Et,
    shuffle: pt
  },
  install: L,
  effects: pe,
  ticker: Ut,
  updateRoot: an.updateRoot,
  plugins: fe,
  globalTimeline: N,
  core: {
    PropTween: Nn,
    globals: ae,
    Tween: yn,
    Timeline: an,
    Animation: rn,
    getCache: ve,
    _removeLinkedListItem: Pe,
    reverting: function () {
      return a;
    },
    context: function (e) {
      if (e && o) {
        o.data.push(e);
        e._ctx = o;
      }
      return o;
    },
    suppressOverwrites: function (e) {
      return i = e;
    }
  }
};
ye(`to,from,fromTo,delayedCall,set,killTweensOf`, function (e) {
  return Un[e] = yn[e];
});
Ut.add(an.updateRoot);
At = Un.to({}, {
  duration: 0
});
function Wn(e, t) {
  for (var n = e._pt; n && n.p !== t && n.op !== t && n.fp !== t;) {
    n = n._next;
  }
  return n;
}
function Gn(e, t) {
  var n = e._targets;
  var r;
  var i;
  var a;
  for (r in t) {
    for (i = n.length; i--;) {
      a = e._ptLookup[i][r];
      if (a &&= a.d) {
        if (a._pt) {
          a = Wn(a, r);
        }
        if (a && a.modifier) {
          a.modifier(t[r], e, n[i], r);
        }
      }
    }
  }
}
function Kn(e, t) {
  return {
    name: e,
    headless: 1,
    rawVars: 1,
    init: function (e, n, r) {
      r._onInit = function (e) {
        var r;
        var i;
        if (h(n)) {
          r = {};
          ye(n, function (e) {
            return r[e] = 1;
          });
          n = r;
        }
        if (t) {
          r = {};
          for (i in n) {
            r[i] = t(n[i]);
          }
          n = r;
        }
        Gn(e, n);
      };
    }
  };
}
var qn = Un.registerPlugin({
  name: `attr`,
  init: function (e, t, n, r, i) {
    var a;
    var o;
    var s;
    this.tween = n;
    for (a in t) {
      s = e.getAttribute(a) || ``;
      o = this.add(e, `setAttribute`, `${s || 0}`, t[a], r, i, 0, 0, a);
      o.op = a;
      o.b = s;
      this._props.push(a);
    }
  },
  render: function (e, t) {
    for (var n = t._pt; n;) {
      if (a) {
        n.set(n.t, n.p, n.b, n);
      } else {
        n.r(e, n.d);
      }
      n = n._next;
    }
  }
}, {
  name: `endArray`,
  headless: 1,
  init: function (e, t) {
    for (var n = t.length; n--;) {
      this.add(e, n, e[n] || 0, t[n], 0, 0, 0, 0, 0, 1);
    }
  }
}, Kn(`roundProps`, ht), Kn(`modifiers`), Kn(`snap`, gt)) || Un;
yn.version = an.version = qn.version = `3.15.0`;
I = 1;
if (x()) {
  Wt();
}
G.Power0;
G.Power1;
G.Power2;
G.Power3;
G.Power4;
G.Linear;
G.Quad;
G.Cubic;
G.Quart;
G.Quint;
G.Strong;
G.Elastic;
G.Back;
G.SteppedEase;
G.Bounce;
G.Sine;
G.Expo;
G.Circ;
var Jn;
var Yn;
var Xn;
var Zn;
var Qn;
var $n;
var er;
function tr() {
  return typeof window < `u`;
}
var nr = {};
var rr = 180 / Math.PI;
var ir = Math.PI / 180;
var ar = Math.atan2;
var or = 100000000;
var sr = /([A-Z])/g;
var cr = /(left|right|width|margin|padding|x)/i;
var lr = /[\s,\(]\S/;
var ur = {
  autoAlpha: `opacity,visibility`,
  scale: `scaleX,scaleY`,
  alpha: `opacity`
};
function dr(e, t) {
  return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 10000) / 10000 + t.u, t);
}
function fr(e, t) {
  return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 10000) / 10000 + t.u, t);
}
function pr(e, t) {
  return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 10000) / 10000 + t.u : t.b, t);
}
function mr(e, t) {
  return t.set(t.t, t.p, e === 1 ? t.e : e ? Math.round((t.s + t.c * e) * 10000) / 10000 + t.u : t.b, t);
}
function hr(e, t) {
  var n = t.s + t.c * e;
  t.set(t.t, t.p, ~~(n + (n < 0 ? -0.5 : 0.5)) + t.u, t);
}
function gr(e, t) {
  return t.set(t.t, t.p, e ? t.e : t.b, t);
}
function _r(e, t) {
  return t.set(t.t, t.p, e === 1 ? t.e : t.b, t);
}
function vr(e, t, n) {
  return e.style[t] = n;
}
function yr(e, t, n) {
  return e.style.setProperty(t, n);
}
function br(e, t, n) {
  return e._gsap[t] = n;
}
function xr(e, t, n) {
  return e._gsap.scaleX = e._gsap.scaleY = n;
}
function Sr(e, t, n, r, i) {
  var a = e._gsap;
  a.scaleX = a.scaleY = n;
  a.renderTransform(i, a);
}
function Cr(e, t, n, r, i) {
  var a = e._gsap;
  a[t] = n;
  a.renderTransform(i, a);
}
var wr = `transform`;
var Tr = `${wr}Origin`;
var Er = function e(t, n) {
  var r = this;
  var i = this.target;
  var a = i.style;
  var o = i._gsap;
  if (t in nr && a) {
    this.tfm = this.tfm || {};
    if (t !== `transform`) {
      t = ur[t] || t;
      if (~t.indexOf(`,`)) {
        t.split(`,`).forEach(function (e) {
          return r.tfm[e] = Gr(i, e);
        });
      } else {
        this.tfm[t] = o.x ? o[t] : Gr(i, t);
      }
      if (t === Tr) {
        this.tfm.zOrigin = o.zOrigin;
      }
    } else {
      return ur.transform.split(`,`).forEach(function (t) {
        return e.call(r, t, n);
      });
    }
    if (this.props.indexOf(wr) >= 0) {
      return;
    }
    if (o.svg) {
      this.svgo = i.getAttribute(`data-svg-origin`);
      this.props.push(Tr, n, ``);
    }
    t = wr;
  }
  if (a || n) {
    this.props.push(t, n, a[t]);
  }
};
function Dr(e) {
  if (e.translate) {
    e.removeProperty(`translate`);
    e.removeProperty(`scale`);
    e.removeProperty(`rotate`);
  }
}
function Or() {
  var e = this.props;
  var t = this.target;
  var n = t.style;
  var r = t._gsap;
  var i;
  var a;
  for (i = 0; i < e.length; i += 3) {
    if (e[i + 1]) {
      if (e[i + 1] === 2) {
        t[e[i]](e[i + 2]);
      } else {
        t[e[i]] = e[i + 2];
      }
    } else if (e[i + 2]) {
      n[e[i]] = e[i + 2];
    } else {
      n.removeProperty(e[i].substr(0, 2) === `--` ? e[i] : e[i].replace(sr, `-$1`).toLowerCase());
    }
  }
  if (this.tfm) {
    for (a in this.tfm) {
      r[a] = this.tfm[a];
    }
    if (r.svg) {
      r.renderTransform();
      t.setAttribute(`data-svg-origin`, this.svgo || ``);
    }
    i = er();
    if ((!i || !i.isStart) && !n[wr]) {
      Dr(n);
      if (r.zOrigin && n[Tr]) {
        n[Tr] += ` ${r.zOrigin}px`;
        r.zOrigin = 0;
        r.renderTransform();
      }
      r.uncache = 1;
    }
  }
}
function kr(e, t) {
  var n = {
    target: e,
    props: [],
    revert: Or,
    save: Er
  };
  if (!e._gsap) {
    qn.core.getCache(e);
  }
  if (t && e.style && e.nodeType) {
    t.split(`,`).forEach(function (e) {
      return n.save(e);
    });
  }
  return n;
}
var Ar;
function jr(e, t) {
  var n = Yn.createElementNS ? Yn.createElementNS((t || `http://www.w3.org/1999/xhtml`).replace(/^https/, `http`), e) : Yn.createElement(e);
  if (n && n.style) {
    return n;
  } else {
    return Yn.createElement(e);
  }
}
var Mr = function e(t, n, r) {
  var i = getComputedStyle(t);
  return i[n] || i.getPropertyValue(n.replace(sr, `-$1`).toLowerCase()) || i.getPropertyValue(n) || !r && e(t, Pr(n) || n, 1) || ``;
};
var Nr = `O,Moz,ms,Ms,Webkit`.split(`,`);
function Pr(e, t, n) {
  var r = (t || Qn).style;
  var i = 5;
  if (e in r && !n) {
    return e;
  }
  for (e = e.charAt(0).toUpperCase() + e.substr(1); i-- && !(Nr[i] + e in r););
  if (i < 0) {
    return null;
  } else {
    return (i === 3 ? `ms` : i >= 0 ? Nr[i] : ``) + e;
  }
}
function Fr() {
  if (tr() && window.document) {
    Jn = window;
    Yn = Jn.document;
    Xn = Yn.documentElement;
    Qn = jr(`div`) || {
      style: {}
    };
    jr(`div`);
    wr = Pr(wr);
    Tr = `${wr}Origin`;
    Qn.style.cssText = `border-width:0;line-height:0;position:absolute;padding:0`;
    Ar = !!Pr(`perspective`);
    er = qn.core.reverting;
    Zn = 1;
  }
}
function Ir(e) {
  var t = e.ownerSVGElement;
  var n = jr(`svg`, t && t.getAttribute(`xmlns`) || `http://www.w3.org/2000/svg`);
  var r = e.cloneNode(true);
  var i;
  r.style.display = `block`;
  n.appendChild(r);
  Xn.appendChild(n);
  try {
    i = r.getBBox();
  } catch {}
  n.removeChild(r);
  Xn.removeChild(n);
  return i;
}
function Lr(e, t) {
  for (var n = t.length; n--;) {
    if (e.hasAttribute(t[n])) {
      return e.getAttribute(t[n]);
    }
  }
}
function Rr(e) {
  var t;
  var n;
  try {
    t = e.getBBox();
  } catch {
    t = Ir(e);
    n = 1;
  }
  if ((!t || !t.width && !t.height) && !n) {
    t = Ir(e);
  }
  if (t && !t.width && !t.x && !t.y) {
    return {
      x: +Lr(e, [`x`, `cx`, `x1`]) || 0,
      y: +Lr(e, [`y`, `cy`, `y1`]) || 0,
      width: 0,
      height: 0
    };
  } else {
    return t;
  }
}
function zr(e) {
  return !!e.getCTM && (!e.parentNode || !!e.ownerSVGElement) && !!Rr(e);
}
function Br(e, t) {
  if (t) {
    var n = e.style;
    var r;
    if (t in nr && t !== Tr) {
      t = wr;
    }
    if (n.removeProperty) {
      r = t.substr(0, 2);
      if (r === `ms` || t.substr(0, 6) === `webkit`) {
        t = `-${t}`;
      }
      n.removeProperty(r === `--` ? t : t.replace(sr, `-$1`).toLowerCase());
    } else {
      n.removeAttribute(t);
    }
  }
}
function Vr(e, t, n, r, i, a) {
  var o = new Nn(e._pt, t, n, 0, 1, a ? _r : gr);
  e._pt = o;
  o.b = r;
  o.e = i;
  e._props.push(n);
  return o;
}
var Hr = {
  deg: 1,
  rad: 1,
  turn: 1
};
var Ur = {
  grid: 1,
  flex: 1
};
var Wr = function e(t, n, r, i) {
  var a = parseFloat(r) || 0;
  var o = `${r}`.trim().substr(`${a}`.length) || `px`;
  var s = Qn.style;
  var c = cr.test(n);
  var l = t.tagName.toLowerCase() === `svg`;
  var u = (l ? `client` : `offset`) + (c ? `Width` : `Height`);
  var d = 100;
  var f = i === `px`;
  var p = i === `%`;
  var m;
  var h;
  var g;
  var _;
  if (i === o || !a || Hr[i] || Hr[o]) {
    return a;
  }
  if (o !== `px` && !f) {
    a = e(t, n, r, `px`);
  }
  _ = t.getCTM && zr(t);
  if ((p || o === `%`) && (nr[n] || ~n.indexOf(`adius`))) {
    m = _ ? t.getBBox()[c ? `width` : `height`] : t[u];
    return H(p ? a / m * d : a / 100 * m);
  }
  s[c ? `width` : `height`] = d + (f ? o : i);
  h = i !== `rem` && ~n.indexOf(`adius`) || i === `em` && t.appendChild && !l ? t : t.parentNode;
  if (_) {
    h = (t.ownerSVGElement || {}).parentNode;
  }
  if (!h || h === Yn || !h.appendChild) {
    h = Yn.body;
  }
  g = h._gsap;
  if (g && p && g.width && c && g.time === Ut.time && !g.uncache) {
    return H(a / g.width * d);
  }
  if (p && (n === `height` || n === `width`)) {
    var v = t.style[n];
    t.style[n] = d + i;
    m = t[u];
    if (v) {
      t.style[n] = v;
    } else {
      Br(t, n);
    }
  } else {
    if ((p || o === `%`) && !Ur[Mr(h, `display`)]) {
      s.position = Mr(t, `position`);
    }
    if (h === t) {
      s.position = `static`;
    }
    h.appendChild(Qn);
    m = Qn[u];
    h.removeChild(Qn);
    s.position = `absolute`;
  }
  if (c && p) {
    g = ve(h);
    g.time = Ut.time;
    g.width = h[u];
  }
  return H(f ? m * a / d : m && a ? d / m * a : 0);
};
function Gr(e, t, n, r) {
  var i;
  if (!Zn) {
    Fr();
  }
  if (t in ur && t !== `transform`) {
    t = ur[t];
    if (~t.indexOf(`,`)) {
      t = t.split(`,`)[0];
    }
  }
  if (nr[t] && t !== `transform`) {
    i = ri(e, r);
    i = t === `transformOrigin` ? i.svg ? i.origin : `${ii(Mr(e, Tr))} ${i.zOrigin}px` : i[t];
  } else {
    i = e.style[t];
    if (!i || i === `auto` || r || ~`${i}`.indexOf(`calc(`)) {
      i = Xr[t] && Xr[t](e, t, n) || Mr(e, t) || V(e, t) || +(t === `opacity`);
    }
  }
  if (n && !~`${i}`.trim().indexOf(` `)) {
    return Wr(e, t, i, n) + n;
  } else {
    return i;
  }
}
function Kr(e, t, r, i) {
  if (!r || r === `none`) {
    var a = Pr(t, e, 1);
    var o = a && Mr(e, a, 1);
    if (o && o !== r) {
      t = a;
      r = o;
    } else if (t === `borderColor`) {
      r = Mr(e, `borderTopColor`);
    }
  }
  var s = new Nn(this._pt, e.style, t, 0, 1, Dn);
  var c = 0;
  var l = 0;
  var u;
  var d;
  var f;
  var p;
  var m;
  var h;
  var g;
  var _;
  var v;
  var y;
  var b;
  var x;
  s.b = r;
  s.e = i;
  r += ``;
  i += ``;
  if (i.substring(0, 6) === `var(--`) {
    i = Mr(e, i.substring(4, i.indexOf(`)`)));
  }
  if (i === `auto`) {
    h = e.style[t];
    e.style[t] = i;
    i = Mr(e, t) || i;
    if (h) {
      e.style[t] = h;
    } else {
      Br(e, t);
    }
  }
  u = [r, i];
  Vt(u);
  r = u[0];
  i = u[1];
  f = r.match(k) || [];
  x = i.match(k) || [];
  if (x.length) {
    while (d = k.exec(i)) {
      g = d[0];
      v = i.substring(c, d.index);
      if (m) {
        m = (m + 1) % 5;
      } else if (v.substr(-5) === `rgba(` || v.substr(-5) === `hsla(`) {
        m = 1;
      }
      if (g !== (h = f[l++] || ``)) {
        p = parseFloat(h) || 0;
        b = h.substr(`${p}`.length);
        if (g.charAt(1) === `=`) {
          g = xe(p, g) + b;
        }
        _ = parseFloat(g);
        y = g.substr(`${_}`.length);
        c = k.lastIndex - y.length;
        if (!y) {
          y = y || n.units[t] || b;
          if (c === i.length) {
            i += y;
            s.e += y;
          }
        }
        if (b !== y) {
          p = Wr(e, t, h, y) || 0;
        }
        s._pt = {
          _next: s._pt,
          p: v || l === 1 ? v : `,`,
          s: p,
          c: _ - p,
          m: m && m < 4 || t === `zIndex` ? Math.round : 0
        };
      }
    }
    s.c = c < i.length ? i.substring(c, i.length) : ``;
  } else {
    s.r = t === `display` && i === `none` ? _r : gr;
  }
  if (j.test(i)) {
    s.e = 0;
  }
  this._pt = s;
  return s;
}
var qr = {
  top: `0%`,
  bottom: `100%`,
  left: `0%`,
  right: `100%`,
  center: `50%`
};
function Jr(e) {
  var t = e.split(` `);
  var n = t[0];
  var r = t[1] || `50%`;
  if (n === `top` || n === `bottom` || r === `left` || r === `right`) {
    e = n;
    n = r;
    r = e;
  }
  t[0] = qr[n] || n;
  t[1] = qr[r] || r;
  return t.join(` `);
}
function Yr(e, t) {
  if (t.tween && t.tween._time === t.tween._dur) {
    var n = t.t;
    var r = n.style;
    var i = t.u;
    var a = n._gsap;
    var o;
    var s;
    var c;
    if (i === `all` || i === true) {
      r.cssText = ``;
      s = 1;
    } else {
      i = i.split(`,`);
      c = i.length;
      while (--c > -1) {
        o = i[c];
        if (nr[o]) {
          s = 1;
          o = o === `transformOrigin` ? Tr : wr;
        }
        Br(n, o);
      }
    }
    if (s) {
      Br(n, wr);
      if (a) {
        if (a.svg) {
          n.removeAttribute(`transform`);
        }
        r.scale = r.rotate = r.translate = `none`;
        ri(n, 1);
        a.uncache = 1;
        Dr(r);
      }
    }
  }
}
var Xr = {
  clearProps: function (e, t, n, r, i) {
    if (i.data !== `isFromStart`) {
      var a = e._pt = new Nn(e._pt, t, n, 0, 0, Yr);
      a.u = r;
      a.pr = -10;
      a.tween = i;
      e._props.push(n);
      return 1;
    }
  }
};
var Zr = [1, 0, 0, 1, 0, 0];
var Qr = {};
function $r(e) {
  return e === `matrix(1, 0, 0, 1, 0, 0)` || e === `none` || !e;
}
function ei(e) {
  var t = Mr(e, wr);
  if ($r(t)) {
    return Zr;
  } else {
    return t.substr(7).match(O).map(H);
  }
}
function ti(e, t) {
  var n = e._gsap || ve(e);
  var r = e.style;
  var i = ei(e);
  var a;
  var o;
  var s;
  var c;
  if (n.svg && e.getAttribute(`transform`)) {
    s = e.transform.baseVal.consolidate().matrix;
    i = [s.a, s.b, s.c, s.d, s.e, s.f];
    if (i.join(`,`) === `1,0,0,1,0,0`) {
      return Zr;
    } else {
      return i;
    }
  } else {
    if (i === Zr && !e.offsetParent && e !== Xn && !n.svg) {
      s = r.display;
      r.display = `block`;
      a = e.parentNode;
      if (!a || !e.offsetParent && !e.getBoundingClientRect().width) {
        c = 1;
        o = e.nextElementSibling;
        Xn.appendChild(e);
      }
      i = ei(e);
      if (s) {
        r.display = s;
      } else {
        Br(e, `display`);
      }
      if (c) {
        if (o) {
          a.insertBefore(e, o);
        } else if (a) {
          a.appendChild(e);
        } else {
          Xn.removeChild(e);
        }
      }
    }
    if (t && i.length > 6) {
      return [i[0], i[1], i[4], i[5], i[12], i[13]];
    } else {
      return i;
    }
  }
}
function ni(e, t, n, r, i, a) {
  var o = e._gsap;
  var s = i || ti(e, true);
  var c = o.xOrigin || 0;
  var l = o.yOrigin || 0;
  var u = o.xOffset || 0;
  var d = o.yOffset || 0;
  var f = s[0];
  var p = s[1];
  var m = s[2];
  var h = s[3];
  var g = s[4];
  var _ = s[5];
  var v = t.split(` `);
  var y = parseFloat(v[0]) || 0;
  var b = parseFloat(v[1]) || 0;
  var x;
  var S;
  var C;
  var w;
  if (n) {
    if (s !== Zr && (S = f * h - p * m)) {
      C = h / S * y + b * (-m / S) + (m * _ - h * g) / S;
      w = y * (-p / S) + f / S * b - (f * _ - p * g) / S;
      y = C;
      b = w;
    }
  } else {
    x = Rr(e);
    y = x.x + (~v[0].indexOf(`%`) ? y / 100 * x.width : y);
    b = x.y + (~(v[1] || v[0]).indexOf(`%`) ? b / 100 * x.height : b);
  }
  if (r || r !== false && o.smooth) {
    g = y - c;
    _ = b - l;
    o.xOffset = u + (g * f + _ * m) - g;
    o.yOffset = d + (g * p + _ * h) - _;
  } else {
    o.xOffset = o.yOffset = 0;
  }
  o.xOrigin = y;
  o.yOrigin = b;
  o.smooth = !!r;
  o.origin = t;
  o.originIsAbsolute = !!n;
  e.style[Tr] = `0px 0px`;
  if (a) {
    Vr(a, o, `xOrigin`, c, y);
    Vr(a, o, `yOrigin`, l, b);
    Vr(a, o, `xOffset`, u, o.xOffset);
    Vr(a, o, `yOffset`, d, o.yOffset);
  }
  e.setAttribute(`data-svg-origin`, `${y} ${b}`);
}
function ri(e, t) {
  var r = e._gsap || new nn(e);
  if (`x` in r && !t && !r.uncache) {
    return r;
  }
  var i = e.style;
  var a = r.scaleX < 0;
  var o = `px`;
  var s = `deg`;
  var c = getComputedStyle(e);
  var l = Mr(e, Tr) || `0`;
  var u = d = f = h = g = _ = v = y = b = 0;
  var d;
  var f;
  var p = m = 1;
  var m;
  var h;
  var g;
  var _;
  var v;
  var y;
  var b;
  var x;
  var S;
  var C;
  var w;
  var T;
  var E;
  var D;
  var O;
  var k;
  var A;
  var j;
  var M;
  var ee;
  var N;
  var P;
  var te;
  var ne;
  var F;
  var re;
  var I;
  var L;
  r.svg = !!e.getCTM && !!zr(e);
  if (c.translate) {
    if (c.translate !== `none` || c.scale !== `none` || c.rotate !== `none`) {
      i[wr] = (c.translate === `none` ? `` : `translate3d(${`${c.translate} 0 0`.split(` `).slice(0, 3).join(`, `)}) `) + (c.rotate === `none` ? `` : `rotate(${c.rotate}) `) + (c.scale === `none` ? `` : `scale(${c.scale.split(` `).join(`,`)}) `) + (c[wr] === `none` ? `` : c[wr]);
    }
    i.scale = i.rotate = i.translate = `none`;
  }
  C = ti(e, r.svg);
  if (r.svg) {
    if (r.uncache) {
      N = e.getBBox();
      l = `${r.xOrigin - N.x}px ${r.yOrigin - N.y}px`;
      ee = ``;
    } else {
      ee = !t && e.getAttribute(`data-svg-origin`);
    }
    ni(e, ee || l, !!ee || r.originIsAbsolute, r.smooth !== false, C);
  }
  x = r.xOrigin || 0;
  S = r.yOrigin || 0;
  if (C !== Zr) {
    D = C[0];
    O = C[1];
    k = C[2];
    A = C[3];
    u = j = C[4];
    d = M = C[5];
    if (C.length === 6) {
      p = Math.sqrt(D * D + O * O);
      m = Math.sqrt(A * A + k * k);
      h = D || O ? ar(O, D) * rr : 0;
      v = k || A ? ar(k, A) * rr + h : 0;
      if (v) {
        m *= Math.abs(Math.cos(v * ir));
      }
      if (r.svg) {
        u -= x - (x * D + S * k);
        d -= S - (x * O + S * A);
      }
    } else {
      L = C[6];
      re = C[7];
      te = C[8];
      ne = C[9];
      F = C[10];
      I = C[11];
      u = C[12];
      d = C[13];
      f = C[14];
      w = ar(L, F);
      g = w * rr;
      if (w) {
        T = Math.cos(-w);
        E = Math.sin(-w);
        ee = j * T + te * E;
        N = M * T + ne * E;
        P = L * T + F * E;
        te = j * -E + te * T;
        ne = M * -E + ne * T;
        F = L * -E + F * T;
        I = re * -E + I * T;
        j = ee;
        M = N;
        L = P;
      }
      w = ar(-k, F);
      _ = w * rr;
      if (w) {
        T = Math.cos(-w);
        E = Math.sin(-w);
        ee = D * T - te * E;
        N = O * T - ne * E;
        P = k * T - F * E;
        I = A * E + I * T;
        D = ee;
        O = N;
        k = P;
      }
      w = ar(O, D);
      h = w * rr;
      if (w) {
        T = Math.cos(w);
        E = Math.sin(w);
        ee = D * T + O * E;
        N = j * T + M * E;
        O = O * T - D * E;
        M = M * T - j * E;
        D = ee;
        j = N;
      }
      if (g && Math.abs(g) + Math.abs(h) > 359.9) {
        g = h = 0;
        _ = 180 - _;
      }
      p = H(Math.sqrt(D * D + O * O + k * k));
      m = H(Math.sqrt(M * M + L * L));
      w = ar(j, M);
      v = Math.abs(w) > 0.0002 ? w * rr : 0;
      b = I ? 1 / (I < 0 ? -I : I) : 0;
    }
    if (r.svg) {
      ee = e.getAttribute(`transform`);
      r.forceCSS = e.setAttribute(`transform`, ``) || !$r(Mr(e, wr));
      if (ee) {
        e.setAttribute(`transform`, ee);
      }
    }
  }
  if (Math.abs(v) > 90 && Math.abs(v) < 270) {
    if (a) {
      p *= -1;
      v += h <= 0 ? 180 : -180;
      h += h <= 0 ? 180 : -180;
    } else {
      m *= -1;
      v += v <= 0 ? 180 : -180;
    }
  }
  t ||= r.uncache;
  r.x = u - ((r.xPercent = u && (!t && r.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-u) ? -50 : 0))) ? e.offsetWidth * r.xPercent / 100 : 0) + o;
  r.y = d - ((r.yPercent = d && (!t && r.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-d) ? -50 : 0))) ? e.offsetHeight * r.yPercent / 100 : 0) + o;
  r.z = f + o;
  r.scaleX = H(p);
  r.scaleY = H(m);
  r.rotation = H(h) + s;
  r.rotationX = H(g) + s;
  r.rotationY = H(_) + s;
  r.skewX = v + s;
  r.skewY = y + s;
  r.transformPerspective = b + o;
  if (r.zOrigin = parseFloat(l.split(` `)[2]) || !t && r.zOrigin || 0) {
    i[Tr] = ii(l);
  }
  r.xOffset = r.yOffset = 0;
  r.force3D = n.force3D;
  r.renderTransform = r.svg ? di : Ar ? ui : oi;
  r.uncache = 0;
  return r;
}
function ii(e) {
  return `${(e = e.split(` `))[0]} ${e[1]}`;
}
function ai(e, t, n) {
  var r = ot(t);
  return H(parseFloat(t) + parseFloat(Wr(e, `x`, `${n}px`, r))) + r;
}
function oi(e, t) {
  t.z = `0px`;
  t.rotationY = t.rotationX = `0deg`;
  t.force3D = 0;
  ui(e, t);
}
var si = `0deg`;
var ci = `0px`;
var li = `) `;
function ui(e, t) {
  var n = t || this;
  var r = n.xPercent;
  var i = n.yPercent;
  var a = n.x;
  var o = n.y;
  var s = n.z;
  var c = n.rotation;
  var l = n.rotationY;
  var u = n.rotationX;
  var d = n.skewX;
  var f = n.skewY;
  var p = n.scaleX;
  var m = n.scaleY;
  var h = n.transformPerspective;
  var g = n.force3D;
  var _ = n.target;
  var v = n.zOrigin;
  var y = ``;
  var b = g === `auto` && e && e !== 1 || g === true;
  if (v && (u !== si || l !== si)) {
    var x = parseFloat(l) * ir;
    var S = Math.sin(x);
    var C = Math.cos(x);
    var w;
    x = parseFloat(u) * ir;
    w = Math.cos(x);
    a = ai(_, a, S * w * -v);
    o = ai(_, o, -Math.sin(x) * -v);
    s = ai(_, s, C * w * -v + v);
  }
  if (h !== ci) {
    y += `perspective(${h}${li}`;
  }
  if (r || i) {
    y += `translate(${r}%, ${i}%) `;
  }
  if (b || a !== ci || o !== ci || s !== ci) {
    y += s !== ci || b ? `translate3d(${a}, ${o}, ${s}) ` : `translate(${a}, ${o}${li}`;
  }
  if (c !== si) {
    y += `rotate(${c}${li}`;
  }
  if (l !== si) {
    y += `rotateY(${l}${li}`;
  }
  if (u !== si) {
    y += `rotateX(${u}${li}`;
  }
  if (d !== si || f !== si) {
    y += `skew(${d}, ${f}${li}`;
  }
  if (p !== 1 || m !== 1) {
    y += `scale(${p}, ${m}${li}`;
  }
  _.style[wr] = y || `translate(0, 0)`;
}
function di(e, t) {
  var n = t || this;
  var r = n.xPercent;
  var i = n.yPercent;
  var a = n.x;
  var o = n.y;
  var s = n.rotation;
  var c = n.skewX;
  var l = n.skewY;
  var u = n.scaleX;
  var d = n.scaleY;
  var f = n.target;
  var p = n.xOrigin;
  var m = n.yOrigin;
  var h = n.xOffset;
  var g = n.yOffset;
  var _ = n.forceCSS;
  var v = parseFloat(a);
  var y = parseFloat(o);
  var b;
  var x;
  var S;
  var C;
  var w;
  s = parseFloat(s);
  c = parseFloat(c);
  l = parseFloat(l);
  if (l) {
    l = parseFloat(l);
    c += l;
    s += l;
  }
  if (s || c) {
    s *= ir;
    c *= ir;
    b = Math.cos(s) * u;
    x = Math.sin(s) * u;
    S = Math.sin(s - c) * -d;
    C = Math.cos(s - c) * d;
    if (c) {
      l *= ir;
      w = Math.tan(c - l);
      w = Math.sqrt(1 + w * w);
      S *= w;
      C *= w;
      if (l) {
        w = Math.tan(l);
        w = Math.sqrt(1 + w * w);
        b *= w;
        x *= w;
      }
    }
    b = H(b);
    x = H(x);
    S = H(S);
    C = H(C);
  } else {
    b = u;
    C = d;
    x = S = 0;
  }
  if (v && !~`${a}`.indexOf(`px`) || y && !~`${o}`.indexOf(`px`)) {
    v = Wr(f, `x`, a, `px`);
    y = Wr(f, `y`, o, `px`);
  }
  if (p || m || h || g) {
    v = H(v + p - (p * b + m * S) + h);
    y = H(y + m - (p * x + m * C) + g);
  }
  if (r || i) {
    w = f.getBBox();
    v = H(v + r / 100 * w.width);
    y = H(y + i / 100 * w.height);
  }
  w = `matrix(${b},${x},${S},${C},${v},${y})`;
  f.setAttribute(`transform`, w);
  if (_) {
    f.style[wr] = w;
  }
}
function fi(e, t, n, r, i) {
  var a = 360;
  var o = h(i);
  var s = parseFloat(i) * (o && ~i.indexOf(`rad`) ? rr : 1) - r;
  var c = `${r + s}deg`;
  var l;
  var u;
  if (o) {
    l = i.split(`_`)[1];
    if (l === `short`) {
      s %= a;
      if (s !== s % (a / 2)) {
        s += s < 0 ? a : -a;
      }
    }
    if (l === `cw` && s < 0) {
      s = (s + a * or) % a - ~~(s / a) * a;
    } else if (l === `ccw` && s > 0) {
      s = (s - a * or) % a - ~~(s / a) * a;
    }
  }
  e._pt = u = new Nn(e._pt, t, n, r, s, fr);
  u.e = c;
  u.u = `deg`;
  e._props.push(n);
  return u;
}
function pi(e, t) {
  for (var n in t) {
    e[n] = t[n];
  }
  return e;
}
function mi(e, t, n) {
  var r = pi({}, n._gsap);
  var i = `perspective,force3D,transformOrigin,svgOrigin`;
  var a = n.style;
  var o;
  var s;
  var c;
  var l;
  var u;
  var d;
  var f;
  var p;
  if (r.svg) {
    c = n.getAttribute(`transform`);
    n.setAttribute(`transform`, ``);
    a[wr] = t;
    o = ri(n, 1);
    Br(n, wr);
    n.setAttribute(`transform`, c);
  } else {
    c = getComputedStyle(n)[wr];
    a[wr] = t;
    o = ri(n, 1);
    a[wr] = c;
  }
  for (s in nr) {
    c = r[s];
    l = o[s];
    if (c !== l && i.indexOf(s) < 0) {
      f = ot(c);
      p = ot(l);
      u = f === p ? parseFloat(c) : Wr(n, s, c, p);
      d = parseFloat(l);
      e._pt = new Nn(e._pt, o, s, u, d - u, dr);
      e._pt.u = p || 0;
      e._props.push(s);
    }
  }
  pi(o, r);
}
ye(`padding,margin,Width,Radius`, function (e, t) {
  var n = `Top`;
  var r = `Right`;
  var i = `Bottom`;
  var a = `Left`;
  var o = (t < 3 ? [n, r, i, a] : [n + a, n + r, i + r, i + a]).map(function (n) {
    if (t < 2) {
      return e + n;
    } else {
      return `border${n}${e}`;
    }
  });
  Xr[t > 1 ? `border${e}` : e] = function (e, t, n, r, i) {
    var a;
    var s;
    if (arguments.length < 4) {
      a = o.map(function (t) {
        return Gr(e, t, n);
      });
      s = a.join(` `);
      if (s.split(a[0]).length === 5) {
        return a[0];
      } else {
        return s;
      }
    }
    a = `${r}`.split(` `);
    s = {};
    o.forEach(function (e, t) {
      return s[e] = a[t] = a[t] || a[(t - 1) / 2 | 0];
    });
    e.init(t, s, i);
  };
});
var hi = {
  name: `css`,
  register: Fr,
  targetTest: function (e) {
    return e.style && e.nodeType;
  },
  init: function (e, t, r, i, a) {
    var o = this._props;
    var s = e.style;
    var c = r.vars.startAt;
    var l;
    var u;
    var d;
    var f;
    var p;
    var m;
    var g;
    var _;
    var v;
    var y;
    var b;
    var x;
    var S;
    var C;
    var w;
    var T;
    var E;
    if (!Zn) {
      Fr();
    }
    this.styles = this.styles || kr(e);
    T = this.styles.props;
    this.tween = r;
    for (g in t) {
      if (g !== `autoRound` && (u = t[g], !fe[g] || !ln(g, t, r, i, e, a))) {
        p = typeof u;
        m = Xr[g];
        if (p === `function`) {
          u = u.call(r, i, e, a);
          p = typeof u;
        }
        if (p === `string` && ~u.indexOf(`random(`)) {
          u = wt(u);
        }
        if (m) {
          if (m(this, e, g, u, r)) {
            w = 1;
          }
        } else if (g.substr(0, 2) === `--`) {
          l = `${getComputedStyle(e).getPropertyValue(g)}`.trim();
          u += ``;
          zt.lastIndex = 0;
          if (!zt.test(l)) {
            _ = ot(l);
            v = ot(u);
            if (v) {
              if (_ !== v) {
                l = Wr(e, g, l, v) + v;
              }
            } else if (_) {
              u += _;
            }
          }
          this.add(s, `setProperty`, l, u, i, a, 0, 0, g);
          o.push(g);
          T.push(g, 0, s[g]);
        } else if (p !== `undefined`) {
          if (c && g in c) {
            l = typeof c[g] == `function` ? c[g].call(r, i, e, a) : c[g];
            if (h(l) && ~l.indexOf(`random(`)) {
              l = wt(l);
            }
            if (!ot(`${l}`) && l !== `auto`) {
              l += n.units[g] || ot(Gr(e, g)) || ``;
            }
            if (`${l}`.charAt(1) === `=`) {
              l = Gr(e, g);
            }
          } else {
            l = Gr(e, g);
          }
          f = parseFloat(l);
          y = p === `string` && u.charAt(1) === `=` && u.substr(0, 2);
          if (y) {
            u = u.substr(2);
          }
          d = parseFloat(u);
          if (g in ur) {
            if (g === `autoAlpha`) {
              if (f === 1 && Gr(e, `visibility`) === `hidden` && d) {
                f = 0;
              }
              T.push(`visibility`, 0, s.visibility);
              Vr(this, s, `visibility`, f ? `inherit` : `hidden`, d ? `inherit` : `hidden`, !d);
            }
            if (g !== `scale` && g !== `transform`) {
              g = ur[g];
              if (~g.indexOf(`,`)) {
                g = g.split(`,`)[0];
              }
            }
          }
          b = g in nr;
          if (b) {
            this.styles.save(g);
            E = u;
            if (p === `string` && u.substring(0, 6) === `var(--`) {
              u = Mr(e, u.substring(4, u.indexOf(`)`)));
              if (u.substring(0, 5) === `calc(`) {
                var D = e.style.perspective;
                e.style.perspective = u;
                u = Mr(e, `perspective`);
                if (D) {
                  e.style.perspective = D;
                } else {
                  Br(e, `perspective`);
                }
              }
              d = parseFloat(u);
            }
            if (!x) {
              S = e._gsap;
              if (!S.renderTransform || !!t.parseTransform) {
                ri(e, t.parseTransform);
              }
              C = t.smoothOrigin !== false && S.smooth;
              x = this._pt = new Nn(this._pt, s, wr, 0, 1, S.renderTransform, S, 0, -1);
              x.dep = 1;
            }
            if (g === `scale`) {
              this._pt = new Nn(this._pt, S, `scaleY`, S.scaleY, (y ? xe(S.scaleY, y + d) : d) - S.scaleY || 0, dr);
              this._pt.u = 0;
              o.push(`scaleY`, g);
              g += `X`;
            } else if (g === `transformOrigin`) {
              T.push(Tr, 0, s[Tr]);
              u = Jr(u);
              if (S.svg) {
                ni(e, u, 0, C, 0, this);
              } else {
                v = parseFloat(u.split(` `)[2]) || 0;
                if (v !== S.zOrigin) {
                  Vr(this, S, `zOrigin`, S.zOrigin, v);
                }
                Vr(this, s, g, ii(l), ii(u));
              }
              continue;
            } else if (g === `svgOrigin`) {
              ni(e, u, 1, C, 0, this);
              continue;
            } else if (g in Qr) {
              fi(this, S, g, f, y ? xe(f, y + u) : u);
              continue;
            } else if (g === `smoothOrigin`) {
              Vr(this, S, `smooth`, S.smooth, u);
              continue;
            } else if (g === `force3D`) {
              S[g] = u;
              continue;
            } else if (g === `transform`) {
              mi(this, u, e);
              continue;
            }
          } else if (!(g in s)) {
            g = Pr(g) || g;
          }
          if (b || (d || d === 0) && (f || f === 0) && !lr.test(u) && g in s) {
            _ = `${l}`.substr(`${f}`.length);
            d ||= 0;
            v = ot(u) || (g in n.units ? n.units[g] : _);
            if (_ !== v) {
              f = Wr(e, g, l, v);
            }
            this._pt = new Nn(this._pt, b ? S : s, g, f, (y ? xe(f, y + d) : d) - f, !b && (v === `px` || g === `zIndex`) && t.autoRound !== false ? hr : dr);
            this._pt.u = v || 0;
            if (b && E !== u) {
              this._pt.b = l;
              this._pt.e = E;
              this._pt.r = mr;
            } else if (_ !== v && v !== `%`) {
              this._pt.b = l;
              this._pt.r = pr;
            }
          } else if (g in s) {
            Kr.call(this, e, g, l, y ? y + u : u);
          } else if (g in e) {
            this.add(e, g, l || e[g], y ? y + u : u, i, a);
          } else if (g !== `parseTransform`) {
            ie(g, u);
            continue;
          }
          if (!b) {
            if (g in s) {
              T.push(g, 0, s[g]);
            } else if (typeof e[g] == `function`) {
              T.push(g, 2, e[g]());
            } else {
              T.push(g, 1, l || e[g]);
            }
          }
          o.push(g);
        }
      }
    }
    if (w) {
      Mn(this);
    }
  },
  render: function (e, t) {
    if (t.tween._time || !er()) {
      for (var n = t._pt; n;) {
        n.r(e, n.d);
        n = n._next;
      }
    } else {
      t.styles.revert();
    }
  },
  get: Gr,
  aliases: ur,
  getSetter: function (e, t, n) {
    var r = ur[t];
    if (r && r.indexOf(`,`) < 0) {
      t = r;
    }
    if (t in nr && t !== Tr && (e._gsap.x || Gr(e, `x`))) {
      if (n && $n === n) {
        if (t === `scale`) {
          return xr;
        } else {
          return br;
        }
      } else {
        return ($n = n || {}) && (t === `scale` ? Sr : Cr);
      }
    } else if (e.style && !v(e.style[t])) {
      return vr;
    } else if (~t.indexOf(`-`)) {
      return yr;
    } else {
      return wn(e, t);
    }
  },
  core: {
    _removeProperty: Br,
    _getMatrix: ti
  }
};
qn.utils.checkPrefix = Pr;
qn.core.getStyleSaver = kr;
(function (e, t, r, i) {
  var a = ye(`${e},${t},${r}`, function (e) {
    nr[e] = 1;
  });
  ye(t, function (e) {
    n.units[e] = `deg`;
    Qr[e] = 1;
  });
  ur[a[13]] = `${e},${t}`;
  ye(i, function (e) {
    var t = e.split(`:`);
    ur[t[1]] = a[t[0]];
  });
})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`, `rotation,rotationX,rotationY,skewX,skewY`, `transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`, `0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`);
ye(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`, function (e) {
  n.units[e] = `px`;
});
qn.registerPlugin(hi);
var K = qn.registerPlugin(hi) || qn;
K.core.Tween;
function gi(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, r.key, r);
  }
}
function _i(e, t, n) {
  if (t) {
    gi(e.prototype, t);
  }
  if (n) {
    gi(e, n);
  }
  return e;
}
var vi;
var yi;
var bi;
var xi;
var Si;
var Ci;
var wi;
var Ti;
var Ei;
var Di;
var Oi;
var ki;
var Ai;
function ji() {
  return vi || typeof window < `u` && (vi = window.gsap) && vi.registerPlugin && vi;
}
var Mi = 1;
var Ni = [];
var q = [];
var Pi = [];
var Fi = Date.now;
function Ii(e, t) {
  return t;
}
function Li() {
  var e = Ei.core;
  var t = e.bridge || {};
  var n = e._scrollers;
  var r = e._proxies;
  n.push.apply(n, q);
  r.push.apply(r, Pi);
  q = n;
  Pi = r;
  Ii = function (e, n) {
    return t[e](n);
  };
}
function Ri(e, t) {
  return ~Pi.indexOf(e) && Pi[Pi.indexOf(e) + 1][t];
}
function zi(e) {
  return !!~Di.indexOf(e);
}
function Bi(e, t, n, r, i) {
  return e.addEventListener(t, n, {
    passive: r !== false,
    capture: !!i
  });
}
function Vi(e, t, n, r) {
  return e.removeEventListener(t, n, !!r);
}
var Hi = `scrollLeft`;
var Ui = `scrollTop`;
function Wi() {
  return Oi && Oi.isPressed || q.cache++;
}
function Gi(e, t) {
  var n = function n(r) {
    if (r || r === 0) {
      if (Mi) {
        bi.history.scrollRestoration = `manual`;
      }
      var i = Oi && Oi.isPressed;
      r = n.v = Math.round(r) || (Oi && Oi.iOS ? 1 : 0);
      e(r);
      n.cacheID = q.cache;
      if (i) {
        Ii(`ss`, r);
      }
    } else if (t || q.cache !== n.cacheID || Ii(`ref`)) {
      n.cacheID = q.cache;
      n.v = e();
    }
    return n.v + n.offset;
  };
  n.offset = 0;
  return e && n;
}
var Ki = {
  s: Hi,
  p: `left`,
  p2: `Left`,
  os: `right`,
  os2: `Right`,
  d: `width`,
  d2: `Width`,
  a: `x`,
  sc: Gi(function (e) {
    if (arguments.length) {
      return bi.scrollTo(e, qi.sc());
    } else {
      return bi.pageXOffset || xi[Hi] || Si[Hi] || Ci[Hi] || 0;
    }
  })
};
var qi = {
  s: Ui,
  p: `top`,
  p2: `Top`,
  os: `bottom`,
  os2: `Bottom`,
  d: `height`,
  d2: `Height`,
  a: `y`,
  op: Ki,
  sc: Gi(function (e) {
    if (arguments.length) {
      return bi.scrollTo(Ki.sc(), e);
    } else {
      return bi.pageYOffset || xi[Ui] || Si[Ui] || Ci[Ui] || 0;
    }
  })
};
function Ji(e, t) {
  return (t && t._ctx && t._ctx.selector || vi.utils.toArray)(e)[0] || (typeof e == `string` && vi.config().nullTargetWarn !== false ? console.warn(`Element not found:`, e) : null);
}
function Yi(e, t) {
  for (var n = t.length; n--;) {
    if (t[n] === e || t[n].contains(e)) {
      return true;
    }
  }
  return false;
}
function Xi(e, t) {
  var n = t.s;
  var r = t.sc;
  if (zi(e)) {
    e = xi.scrollingElement || Si;
  }
  var i = q.indexOf(e);
  var a = r === qi.sc ? 1 : 2;
  if (!~i) {
    i = q.push(e) - 1;
  }
  if (!q[i + a]) {
    Bi(e, `scroll`, Wi);
  }
  var o = q[i + a];
  var s = o || (q[i + a] = Gi(Ri(e, n), true) || (zi(e) ? r : Gi(function (t) {
    if (arguments.length) {
      return e[n] = t;
    } else {
      return e[n];
    }
  })));
  s.target = e;
  if (!o) {
    s.smooth = vi.getProperty(e, `scrollBehavior`) === `smooth`;
  }
  return s;
}
function Zi(e, t, n) {
  var r = e;
  var i = e;
  var a = Fi();
  var o = a;
  var s = t || 50;
  var c = Math.max(500, s * 3);
  function l(e, t) {
    var c = Fi();
    if (t || c - a > s) {
      i = r;
      r = e;
      o = a;
      a = c;
    } else if (n) {
      r += e;
    } else {
      r = i + (e - i) / (c - o) * (a - o);
    }
  }
  return {
    update: l,
    reset: function () {
      i = r = n ? 0 : r;
      o = a = 0;
    },
    getVelocity: function (e) {
      var t = o;
      var s = i;
      var u = Fi();
      if ((e || e === 0) && e !== r) {
        l(e);
      }
      if (a === o || u - o > c) {
        return 0;
      } else {
        return (r + (n ? s : -s)) / ((n ? u : a) - t) * 1000;
      }
    }
  };
}
function Qi(e, t) {
  if (t && !e._gsapAllow && e.cancelable !== false) {
    e.preventDefault();
  }
  if (e.changedTouches) {
    return e.changedTouches[0];
  } else {
    return e;
  }
}
function $i(e) {
  var t = Math.max.apply(Math, e);
  var n = Math.min.apply(Math, e);
  if (Math.abs(t) >= Math.abs(n)) {
    return t;
  } else {
    return n;
  }
}
function ea() {
  Ei = vi.core.globals().ScrollTrigger;
  if (Ei && Ei.core) {
    Li();
  }
}
function ta(e) {
  vi = e || ji();
  if (!yi && vi && typeof document < `u` && document.body) {
    bi = window;
    xi = document;
    Si = xi.documentElement;
    Ci = xi.body;
    Di = [bi, xi, Si, Ci];
    vi.utils.clamp;
    Ai = vi.core.context || function () {};
    Ti = `onpointerenter` in Ci ? `pointer` : `mouse`;
    wi = na.isTouch = bi.matchMedia && bi.matchMedia(`(hover: none), (pointer: coarse)`).matches ? 1 : `ontouchstart` in bi || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0;
    ki = na.eventTypes = (`ontouchstart` in Si ? `touchstart,touchmove,touchcancel,touchend` : `onpointerdown` in Si ? `pointerdown,pointermove,pointercancel,pointerup` : `mousedown,mousemove,mouseup,mouseup`).split(`,`);
    setTimeout(function () {
      return Mi = 0;
    }, 500);
    yi = 1;
  }
  if (!Ei) {
    ea();
  }
  return yi;
}
Ki.op = qi;
q.cache = 0;
var na = function () {
  function e(e) {
    this.init(e);
  }
  var t = e.prototype;
  t.init = function (e) {
    if (!yi && !ta(vi)) {
      console.warn(`Please gsap.registerPlugin(Observer)`);
    }
    if (!Ei) {
      ea();
    }
    var t = e.tolerance;
    var n = e.dragMinimum;
    var r = e.type;
    var i = e.target;
    var a = e.lineHeight;
    var o = e.debounce;
    var s = e.preventDefault;
    var c = e.onStop;
    var l = e.onStopDelay;
    var u = e.ignore;
    var d = e.wheelSpeed;
    var f = e.event;
    var p = e.onDragStart;
    var m = e.onDragEnd;
    var h = e.onDrag;
    var g = e.onPress;
    var _ = e.onRelease;
    var v = e.onRight;
    var y = e.onLeft;
    var b = e.onUp;
    var x = e.onDown;
    var S = e.onChangeX;
    var C = e.onChangeY;
    var w = e.onChange;
    var T = e.onToggleX;
    var E = e.onToggleY;
    var D = e.onHover;
    var O = e.onHoverEnd;
    var k = e.onMove;
    var A = e.ignoreCheck;
    var j = e.isNormalizer;
    var M = e.onGestureStart;
    var ee = e.onGestureEnd;
    var N = e.onWheel;
    var P = e.onEnable;
    var te = e.onDisable;
    var ne = e.onClick;
    var F = e.scrollSpeed;
    var re = e.capture;
    var I = e.allowClicks;
    var L = e.lockAxis;
    var ie = e.onLockAxis;
    this.target = i = Ji(i) || Si;
    this.vars = e;
    u &&= vi.utils.toArray(u);
    t ||= 1e-9;
    n ||= 0;
    d ||= 1;
    F ||= 1;
    r ||= `wheel,touch,pointer`;
    o = o !== false;
    a ||= parseFloat(bi.getComputedStyle(Ci).lineHeight) || 22;
    var R;
    var ae;
    var oe;
    var se;
    var z;
    var ce;
    var le;
    var B = this;
    var ue = 0;
    var de = 0;
    var fe = e.passive || !s && e.passive !== false;
    var pe = Xi(i, Ki);
    var me = Xi(i, qi);
    var he = pe();
    var ge = me();
    var _e = ~r.indexOf(`touch`) && !~r.indexOf(`pointer`) && ki[0] === `pointerdown`;
    var ve = zi(i);
    var V = i.ownerDocument || xi;
    var ye = [0, 0, 0];
    var H = [0, 0, 0];
    var be = 0;
    function xe() {
      return be = Fi();
    }
    function Se(e, t) {
      return (B.event = e) && u && Yi(e.target, u) || t && _e && e.pointerType !== `touch` || A && A(e, t);
    }
    function Ce() {
      B._vx.reset();
      B._vy.reset();
      ae.pause();
      if (c) {
        c(B);
      }
    }
    function we() {
      var e = B.deltaX = $i(ye);
      var n = B.deltaY = $i(H);
      var r = Math.abs(e) >= t;
      var i = Math.abs(n) >= t;
      if (w && (r || i)) {
        w(B, e, n, ye, H);
      }
      if (r) {
        if (v && B.deltaX > 0) {
          v(B);
        }
        if (y && B.deltaX < 0) {
          y(B);
        }
        if (S) {
          S(B);
        }
        if (T && B.deltaX < 0 != ue < 0) {
          T(B);
        }
        ue = B.deltaX;
        ye[0] = ye[1] = ye[2] = 0;
      }
      if (i) {
        if (x && B.deltaY > 0) {
          x(B);
        }
        if (b && B.deltaY < 0) {
          b(B);
        }
        if (C) {
          C(B);
        }
        if (E && B.deltaY < 0 != de < 0) {
          E(B);
        }
        de = B.deltaY;
        H[0] = H[1] = H[2] = 0;
      }
      if (se || oe) {
        if (k) {
          k(B);
        }
        oe &&= (p && oe === 1 && p(B), h && h(B), 0);
        se = false;
      }
      if (ce && !(ce = false) && ie) {
        ie(B);
      }
      z &&= (N(B), false);
      R = 0;
    }
    function Te(e, t, n) {
      ye[n] += e;
      H[n] += t;
      B._vx.update(e);
      B._vy.update(t);
      if (o) {
        R ||= requestAnimationFrame(we);
      } else {
        we();
      }
    }
    function Ee(e, t) {
      if (L && !le) {
        B.axis = le = Math.abs(e) > Math.abs(t) ? `x` : `y`;
        ce = true;
      }
      if (le !== `y`) {
        ye[2] += e;
        B._vx.update(e, true);
      }
      if (le !== `x`) {
        H[2] += t;
        B._vy.update(t, true);
      }
      if (o) {
        R ||= requestAnimationFrame(we);
      } else {
        we();
      }
    }
    function De(e) {
      if (!Se(e, 1)) {
        e = Qi(e, s);
        var t = e.clientX;
        var r = e.clientY;
        var i = t - B.x;
        var a = r - B.y;
        var o = B.isDragging;
        B.x = t;
        B.y = r;
        if (o || (i || a) && (Math.abs(B.startX - t) >= n || Math.abs(B.startY - r) >= n)) {
          oe ||= o ? 2 : 1;
          if (!o) {
            B.isDragging = true;
          }
          Ee(i, a);
        }
      }
    }
    var U = B.onPress = function (e) {
      if (!Se(e, 1) && (!e || !e.button)) {
        B.axis = le = null;
        ae.pause();
        B.isPressed = true;
        e = Qi(e);
        ue = de = 0;
        B.startX = B.x = e.clientX;
        B.startY = B.y = e.clientY;
        B._vx.reset();
        B._vy.reset();
        Bi(j ? i : V, ki[1], De, fe, true);
        B.deltaX = B.deltaY = 0;
        if (g) {
          g(B);
        }
      }
    };
    var Oe = B.onRelease = function (e) {
      if (!Se(e, 1)) {
        Vi(j ? i : V, ki[1], De, true);
        var t = !isNaN(B.y - B.startY);
        var n = B.isDragging;
        var r = n && (Math.abs(B.x - B.startX) > 3 || Math.abs(B.y - B.startY) > 3);
        var a = Qi(e);
        if (!r && t) {
          B._vx.reset();
          B._vy.reset();
          if (s && I) {
            vi.delayedCall(0.08, function () {
              if (Fi() - be > 300 && !e.defaultPrevented) {
                if (e.target.click) {
                  e.target.click();
                } else if (V.createEvent) {
                  var t = V.createEvent(`MouseEvents`);
                  t.initMouseEvent(`click`, true, true, bi, 1, a.screenX, a.screenY, a.clientX, a.clientY, false, false, false, false, 0, null);
                  e.target.dispatchEvent(t);
                }
              }
            });
          }
        }
        B.isDragging = B.isGesturing = B.isPressed = false;
        if (c && n && !j) {
          ae.restart(true);
        }
        if (oe) {
          we();
        }
        if (m && n) {
          m(B);
        }
        if (_) {
          _(B, r);
        }
      }
    };
    function W(e) {
      return e.touches && e.touches.length > 1 && (B.isGesturing = true) && M(e, B.isDragging);
    }
    function ke() {
      return (B.isGesturing = false) || ee(B);
    }
    function Ae(e) {
      if (!Se(e)) {
        var t = pe();
        var n = me();
        Te((t - he) * F, (n - ge) * F, 1);
        he = t;
        ge = n;
        if (c) {
          ae.restart(true);
        }
      }
    }
    function je(e) {
      if (!Se(e)) {
        e = Qi(e, s);
        if (N) {
          z = true;
        }
        var t = (e.deltaMode === 1 ? a : e.deltaMode === 2 ? bi.innerHeight : 1) * d;
        Te(e.deltaX * t, e.deltaY * t, 0);
        if (c && !j) {
          ae.restart(true);
        }
      }
    }
    function Me(e) {
      if (!Se(e)) {
        var t = e.clientX;
        var n = e.clientY;
        var r = t - B.x;
        var i = n - B.y;
        B.x = t;
        B.y = n;
        se = true;
        if (c) {
          ae.restart(true);
        }
        if (r || i) {
          Ee(r, i);
        }
      }
    }
    function Ne(e) {
      B.event = e;
      D(B);
    }
    function Pe(e) {
      B.event = e;
      O(B);
    }
    function Fe(e) {
      return Se(e) || Qi(e, s) && ne(B);
    }
    ae = B._dc = vi.delayedCall(l || 0.25, Ce).pause();
    B.deltaX = B.deltaY = 0;
    B._vx = Zi(0, 50, true);
    B._vy = Zi(0, 50, true);
    B.scrollX = pe;
    B.scrollY = me;
    B.isDragging = B.isGesturing = B.isPressed = false;
    Ai(this);
    B.enable = function (e) {
      if (!B.isEnabled) {
        Bi(ve ? V : i, `scroll`, Wi);
        if (r.indexOf(`scroll`) >= 0) {
          Bi(ve ? V : i, `scroll`, Ae, fe, re);
        }
        if (r.indexOf(`wheel`) >= 0) {
          Bi(i, `wheel`, je, fe, re);
        }
        if (r.indexOf(`touch`) >= 0 && wi || r.indexOf(`pointer`) >= 0) {
          Bi(i, ki[0], U, fe, re);
          Bi(V, ki[2], Oe);
          Bi(V, ki[3], Oe);
          if (I) {
            Bi(i, `click`, xe, true, true);
          }
          if (ne) {
            Bi(i, `click`, Fe);
          }
          if (M) {
            Bi(V, `gesturestart`, W);
          }
          if (ee) {
            Bi(V, `gestureend`, ke);
          }
          if (D) {
            Bi(i, `${Ti}enter`, Ne);
          }
          if (O) {
            Bi(i, `${Ti}leave`, Pe);
          }
          if (k) {
            Bi(i, `${Ti}move`, Me);
          }
        }
        B.isEnabled = true;
        B.isDragging = B.isGesturing = B.isPressed = se = oe = false;
        B._vx.reset();
        B._vy.reset();
        he = pe();
        ge = me();
        if (e && e.type) {
          U(e);
        }
        if (P) {
          P(B);
        }
      }
      return B;
    };
    B.disable = function () {
      if (B.isEnabled) {
        if (!Ni.filter(function (e) {
          return e !== B && zi(e.target);
        }).length) {
          Vi(ve ? V : i, `scroll`, Wi);
        }
        if (B.isPressed) {
          B._vx.reset();
          B._vy.reset();
          Vi(j ? i : V, ki[1], De, true);
        }
        Vi(ve ? V : i, `scroll`, Ae, re);
        Vi(i, `wheel`, je, re);
        Vi(i, ki[0], U, re);
        Vi(V, ki[2], Oe);
        Vi(V, ki[3], Oe);
        Vi(i, `click`, xe, true);
        Vi(i, `click`, Fe);
        Vi(V, `gesturestart`, W);
        Vi(V, `gestureend`, ke);
        Vi(i, `${Ti}enter`, Ne);
        Vi(i, `${Ti}leave`, Pe);
        Vi(i, `${Ti}move`, Me);
        B.isEnabled = B.isPressed = B.isDragging = false;
        if (te) {
          te(B);
        }
      }
    };
    B.kill = B.revert = function () {
      B.disable();
      var e = Ni.indexOf(B);
      if (e >= 0) {
        Ni.splice(e, 1);
      }
      if (Oi === B) {
        Oi = 0;
      }
    };
    Ni.push(B);
    if (j && zi(i)) {
      Oi = B;
    }
    B.enable(f);
  };
  _i(e, [{
    key: `velocityX`,
    get: function () {
      return this._vx.getVelocity();
    }
  }, {
    key: `velocityY`,
    get: function () {
      return this._vy.getVelocity();
    }
  }]);
  return e;
}();
na.version = `3.15.0`;
na.create = function (e) {
  return new na(e);
};
na.register = ta;
na.getAll = function () {
  return Ni.slice();
};
na.getById = function (e) {
  return Ni.filter(function (t) {
    return t.vars.id === e;
  })[0];
};
if (ji()) {
  vi.registerPlugin(na);
}
var J;
var ra;
var Y;
var ia;
var aa;
var X;
var oa;
var sa;
var ca;
var la;
var ua;
var da;
var fa;
var pa;
var ma;
var ha;
var ga;
var _a;
var va;
var ya;
var ba;
var xa;
var Sa;
var Ca;
var wa;
var Ta;
var Ea;
var Da;
var Oa;
var ka;
var Aa;
var ja;
var Ma;
var Na;
var Pa = 1;
var Fa = Date.now;
var Ia = Fa();
var La = 0;
var Ra = 0;
function za(e, t, n) {
  var r = to(e) && (e.substr(0, 6) === `clamp(` || e.indexOf(`max`) > -1);
  n[`_${t}Clamp`] = r;
  if (r) {
    return e.substr(6, e.length - 7);
  } else {
    return e;
  }
}
function Ba(e, t) {
  if (t && (!to(e) || e.substr(0, 6) !== `clamp(`)) {
    return `clamp(${e})`;
  } else {
    return e;
  }
}
var Va = function e() {
  return Ra && requestAnimationFrame(e);
};
function Ha() {
  return pa = 1;
}
function Ua() {
  return pa = 0;
}
function Wa(e) {
  return e;
}
function Ga(e) {
  return Math.round(e * 100000) / 100000 || 0;
}
function Ka() {
  return typeof window < `u`;
}
function qa() {
  return J || Ka() && (J = window.gsap) && J.registerPlugin && J;
}
function Ja(e) {
  return !!~oa.indexOf(e);
}
function Ya(e) {
  return (e === `Height` ? Aa : Y[`inner${e}`]) || aa[`client${e}`] || X[`client${e}`];
}
function Xa(e) {
  return Ri(e, `getBoundingClientRect`) || (Ja(e) ? function () {
    Cs.width = Y.innerWidth;
    Cs.height = Aa;
    return Cs;
  } : function () {
    return Do(e);
  });
}
function Za(e, t, n) {
  var r = n.d;
  var i = n.d2;
  var a = n.a;
  if (a = Ri(e, `getBoundingClientRect`)) {
    return function () {
      return a()[r];
    };
  } else {
    return function () {
      return (t ? Ya(i) : e[`client${i}`]) || 0;
    };
  }
}
function Qa(e, t) {
  if (!t || ~Pi.indexOf(e)) {
    return Xa(e);
  } else {
    return function () {
      return Cs;
    };
  }
}
function $a(e, t) {
  var n = t.s;
  var r = t.d2;
  var i = t.d;
  var a = t.a;
  return Math.max(0, (n = `scroll${r}`) && (a = Ri(e, n)) ? a() - Xa(e)()[i] : Ja(e) ? (aa[n] || X[n]) - Ya(r) : e[n] - e[`offset${r}`]);
}
function eo(e, t) {
  for (var n = 0; n < va.length; n += 3) {
    if (!t || ~t.indexOf(va[n + 1])) {
      e(va[n], va[n + 1], va[n + 2]);
    }
  }
}
function to(e) {
  return typeof e == `string`;
}
function no(e) {
  return typeof e == `function`;
}
function ro(e) {
  return typeof e == `number`;
}
function io(e) {
  return typeof e == `object`;
}
function ao(e, t, n) {
  return e && e.progress(+!t) && n && e.pause();
}
function oo(e, t, n) {
  if (e.enabled) {
    var r = e._ctx ? e._ctx.add(function () {
      return t(e, n);
    }) : t(e, n);
    if (r && r.totalTime) {
      e.callbackAnimation = r;
    }
  }
}
var so = Math.abs;
var co = `left`;
var lo = `top`;
var uo = `right`;
var fo = `bottom`;
var po = `width`;
var mo = `height`;
var ho = `Right`;
var go = `Left`;
var _o = `Top`;
var vo = `Bottom`;
var yo = `padding`;
var bo = `margin`;
var xo = `Width`;
var So = `Height`;
var Co = `px`;
function wo(e) {
  return Y.getComputedStyle(e.nodeType === Node.DOCUMENT_NODE ? e.scrollingElement : e);
}
function To(e) {
  var t = wo(e).position;
  e.style.position = t === `absolute` || t === `fixed` ? t : `relative`;
}
function Eo(e, t) {
  for (var n in t) {
    if (!(n in e)) {
      e[n] = t[n];
    }
  }
  return e;
}
function Do(e, t) {
  var n = t && wo(e)[ma] !== `matrix(1, 0, 0, 1, 0, 0)` && J.to(e, {
    x: 0,
    y: 0,
    xPercent: 0,
    yPercent: 0,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0
  }).progress(1);
  var r = e.getBoundingClientRect ? e.getBoundingClientRect() : e.scrollingElement.getBoundingClientRect();
  if (n) {
    n.progress(0).kill();
  }
  return r;
}
function Oo(e, t) {
  var n = t.d2;
  return e[`offset${n}`] || e[`client${n}`] || 0;
}
function ko(e) {
  var t = [];
  var n = e.labels;
  var r = e.duration();
  var i;
  for (i in n) {
    t.push(n[i] / r);
  }
  return t;
}
function Ao(e) {
  return function (t) {
    return J.utils.snap(ko(e), t);
  };
}
function jo(e) {
  var t = J.utils.snap(e);
  var n = Array.isArray(e) && e.slice(0).sort(function (e, t) {
    return e - t;
  });
  if (n) {
    return function (e, r, i = 0.001) {
      var a;
      if (!r) {
        return t(e);
      }
      if (r > 0) {
        e -= i;
        a = 0;
        for (; a < n.length; a++) {
          if (n[a] >= e) {
            return n[a];
          }
        }
        return n[a - 1];
      } else {
        a = n.length;
        e += i;
        while (a--) {
          if (n[a] <= e) {
            return n[a];
          }
        }
      }
      return n[0];
    };
  } else {
    return function (n, r, i = 0.001) {
      var a = t(n);
      if (!r || Math.abs(a - n) < i || a - n < 0 == r < 0) {
        return a;
      } else {
        return t(r < 0 ? n - e : n + e);
      }
    };
  }
}
function Mo(e) {
  return function (t, n) {
    return jo(ko(e))(t, n.direction);
  };
}
function No(e, t, n, r) {
  return n.split(`,`).forEach(function (n) {
    return e(t, n, r);
  });
}
function Po(e, t, n, r, i) {
  return e.addEventListener(t, n, {
    passive: !r,
    capture: !!i
  });
}
function Fo(e, t, n, r) {
  return e.removeEventListener(t, n, !!r);
}
function Io(e, t, n) {
  n &&= n.wheelHandler;
  if (n) {
    e(t, `wheel`, n);
    e(t, `touchmove`, n);
  }
}
var Lo = {
  startColor: `green`,
  endColor: `red`,
  indent: 0,
  fontSize: `16px`,
  fontWeight: `normal`
};
var Ro = {
  toggleActions: `play`,
  anticipatePin: 0
};
var zo = {
  top: 0,
  left: 0,
  center: 0.5,
  bottom: 1,
  right: 1
};
function Bo(e, t) {
  if (to(e)) {
    var n = e.indexOf(`=`);
    var r = ~n ? +(e.charAt(n - 1) + 1) * parseFloat(e.substr(n + 1)) : 0;
    if (~n) {
      if (e.indexOf(`%`) > n) {
        r *= t / 100;
      }
      e = e.substr(0, n - 1);
    }
    e = r + (e in zo ? zo[e] * t : ~e.indexOf(`%`) ? parseFloat(e) * t / 100 : parseFloat(e) || 0);
  }
  return e;
}
function Vo(e, t, n, r, i, a, o, s) {
  var c = i.startColor;
  var l = i.endColor;
  var u = i.fontSize;
  var d = i.indent;
  var f = i.fontWeight;
  var p = ia.createElement(`div`);
  var m = Ja(n) || Ri(n, `pinType`) === `fixed`;
  var h = e.indexOf(`scroller`) !== -1;
  var g = m ? X : n.tagName === `IFRAME` ? n.contentDocument.body : n;
  var _ = e.indexOf(`start`) !== -1;
  var v = _ ? c : l;
  var y = `border-color:${v};font-size:${u};color:${v};font-weight:${f};pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;
  y += `position:${(h || s) && m ? `fixed;` : `absolute;`}`;
  if (h || s || !m) {
    y += `${r === qi ? uo : fo}:${a + parseFloat(d)}px;`;
  }
  if (o) {
    y += `box-sizing:border-box;text-align:left;width:${o.offsetWidth}px;`;
  }
  p._isStart = _;
  p.setAttribute(`class`, `gsap-marker-${e}${t ? ` marker-${t}` : ``}`);
  p.style.cssText = y;
  p.innerText = t || t === 0 ? `${e}-${t}` : e;
  if (g.children[0]) {
    g.insertBefore(p, g.children[0]);
  } else {
    g.appendChild(p);
  }
  p._offset = p[`offset${r.op.d2}`];
  Ho(p, 0, r, _);
  return p;
}
function Ho(e, t, n, r) {
  var i = {
    display: `block`
  };
  var a = n[r ? `os2` : `p2`];
  var o = n[r ? `p2` : `os2`];
  e._isFlipped = r;
  i[`${n.a}Percent`] = r ? -100 : 0;
  i[n.a] = r ? `1px` : 0;
  i[`border${a}${xo}`] = 1;
  i[`border${o}${xo}`] = 0;
  i[n.p] = `${t}px`;
  J.set(e, i);
}
var Z = [];
var Uo = {};
var Wo;
function Go() {
  return Fa() - La > 34 && (Wo ||= requestAnimationFrame(ms));
}
function Ko() {
  if (!Sa || !Sa.isPressed || Sa.startX > X.clientWidth) {
    q.cache++;
    if (Sa) {
      Wo ||= requestAnimationFrame(ms);
    } else {
      ms();
    }
    if (!La) {
      Qo(`scrollStart`);
    }
    La = Fa();
  }
}
function qo() {
  Ta = Y.innerWidth;
  wa = Y.innerHeight;
}
function Jo(e) {
  q.cache++;
  if (e === true || !fa && !xa && !ia.fullscreenElement && !ia.webkitFullscreenElement && (!Ca || Ta !== Y.innerWidth || Math.abs(Y.innerHeight - wa) > Y.innerHeight * 0.25)) {
    sa.restart(true);
  }
}
var Yo = {};
var Xo = [];
var Zo = function e() {
  return Fo(Q, `scrollEnd`, e) || us(true);
};
function Qo(e) {
  return Yo[e] && Yo[e].map(function (e) {
    return e();
  }) || Xo;
}
var $o = [];
function es(e) {
  for (var t = 0; t < $o.length; t += 5) {
    if (!e || $o[t + 4] && $o[t + 4].query === e) {
      $o[t].style.cssText = $o[t + 1];
      if ($o[t].getBBox) {
        $o[t].setAttribute(`transform`, $o[t + 2] || ``);
      }
      $o[t + 3].uncache = 1;
    }
  }
}
function ts() {
  return q.forEach(function (e) {
    return no(e) && ++e.cacheID && (e.rec = e());
  });
}
function ns(e, t) {
  var n;
  for (ha = 0; ha < Z.length; ha++) {
    n = Z[ha];
    if (n && (!t || n._ctx === t)) {
      if (e) {
        n.kill(1);
      } else {
        n.revert(true, true);
      }
    }
  }
  ja = true;
  if (t) {
    es(t);
  }
  if (!t) {
    Qo(`revert`);
  }
}
function rs(e, t) {
  q.cache++;
  if (t || !is) {
    q.forEach(function (e) {
      return no(e) && e.cacheID++ && (e.rec = 0);
    });
  }
  if (to(e)) {
    Y.history.scrollRestoration = Oa = e;
  }
}
var is;
var as = 0;
var os;
function ss() {
  if (os !== as) {
    var e = os = as;
    requestAnimationFrame(function () {
      return e === as && us(true);
    });
  }
}
function cs() {
  X.appendChild(ka);
  Aa = !Sa && ka.offsetHeight || Y.innerHeight;
  X.removeChild(ka);
}
function ls(e) {
  return ca(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function (t) {
    return t.style.display = e ? `none` : `block`;
  });
}
function us(e, t) {
  aa = ia.documentElement;
  X = ia.body;
  oa = [Y, ia, aa, X];
  if (La && !e && !ja) {
    Po(Q, `scrollEnd`, Zo);
    return;
  }
  cs();
  is = Q.isRefreshing = true;
  if (!ja) {
    ts();
  }
  var n = Qo(`refreshInit`);
  if (ya) {
    Q.sort();
  }
  if (!t) {
    ns();
  }
  q.forEach(function (e) {
    if (no(e)) {
      if (e.smooth) {
        e.target.style.scrollBehavior = `auto`;
      }
      e(0);
    }
  });
  Z.slice(0).forEach(function (e) {
    return e.refresh();
  });
  ja = false;
  Z.forEach(function (e) {
    if (e._subPinOffset && e.pin) {
      var t = e.vars.horizontal ? `offsetWidth` : `offsetHeight`;
      var n = e.pin[t];
      e.revert(true, 1);
      e.adjustPinSpacing(e.pin[t] - n);
      e.refresh();
    }
  });
  Ma = 1;
  ls(true);
  Z.forEach(function (e) {
    var t = $a(e.scroller, e._dir);
    var n = e.vars.end === `max` || e._endClamp && e.end > t;
    var r = e._startClamp && e.start >= t;
    if (n || r) {
      e.setPositions(r ? t - 1 : e.start, n ? Math.max(r ? t : e.start + 1, t) : e.end, true);
    }
  });
  ls(false);
  Ma = 0;
  n.forEach(function (e) {
    return e && e.render && e.render(-1);
  });
  q.forEach(function (e) {
    if (no(e)) {
      if (e.smooth) {
        requestAnimationFrame(function () {
          return e.target.style.scrollBehavior = `smooth`;
        });
      }
      if (e.rec) {
        e(e.rec);
      }
    }
  });
  rs(Oa, 1);
  sa.pause();
  as++;
  is = 2;
  ms(2);
  Z.forEach(function (e) {
    return no(e.vars.onRefresh) && e.vars.onRefresh(e);
  });
  is = Q.isRefreshing = false;
  Qo(`refresh`);
}
var ds = 0;
var fs = 1;
var ps;
function ms(e) {
  if (e === 2 || !is && !ja) {
    Q.isUpdating = true;
    if (ps) {
      ps.update(0);
    }
    var t = Z.length;
    var n = Fa();
    var r = n - Ia >= 50;
    var i = t && Z[0].scroll();
    fs = ds > i ? -1 : 1;
    if (!is) {
      ds = i;
    }
    if (r) {
      if (La && !pa && n - La > 200) {
        La = 0;
        Qo(`scrollEnd`);
      }
      ua = Ia;
      Ia = n;
    }
    if (fs < 0) {
      for (ha = t; ha-- > 0;) {
        if (Z[ha]) {
          Z[ha].update(0, r);
        }
      }
      fs = 1;
    } else {
      for (ha = 0; ha < t; ha++) {
        if (Z[ha]) {
          Z[ha].update(0, r);
        }
      }
    }
    Q.isUpdating = false;
  }
  Wo = 0;
}
var hs = [co, lo, fo, uo, bo + vo, bo + ho, bo + _o, bo + go, `display`, `flexShrink`, `float`, `zIndex`, `gridColumnStart`, `gridColumnEnd`, `gridRowStart`, `gridRowEnd`, `gridArea`, `justifySelf`, `alignSelf`, `placeSelf`, `order`];
var gs = hs.concat([po, mo, `boxSizing`, `max${xo}`, `max${So}`, `position`, bo, yo, yo + _o, yo + ho, yo + vo, yo + go]);
function _s(e, t, n) {
  bs(n);
  var r = e._gsap;
  if (r.spacerIsNative) {
    bs(r.spacerState);
  } else if (e._gsap.swappedIn) {
    var i = t.parentNode;
    if (i) {
      i.insertBefore(e, t);
      i.removeChild(t);
    }
  }
  e._gsap.swappedIn = false;
}
function vs(e, t, n, r) {
  if (!e._gsap.swappedIn) {
    for (var i = hs.length, a = t.style, o = e.style, s; i--;) {
      s = hs[i];
      a[s] = n[s];
    }
    a.position = n.position === `absolute` ? `absolute` : `relative`;
    if (n.display === `inline`) {
      a.display = `inline-block`;
    }
    o[fo] = o[uo] = `auto`;
    a.flexBasis = n.flexBasis || `auto`;
    a.overflow = `visible`;
    a.boxSizing = `border-box`;
    a[po] = Oo(e, Ki) + Co;
    a[mo] = Oo(e, qi) + Co;
    a[yo] = o[bo] = o[lo] = o[co] = `0`;
    bs(r);
    o[po] = o[`max${xo}`] = n[po];
    o[mo] = o[`max${So}`] = n[mo];
    o[yo] = n[yo];
    if (e.parentNode !== t) {
      e.parentNode.insertBefore(t, e);
      t.appendChild(e);
    }
    e._gsap.swappedIn = true;
  }
}
var ys = /([A-Z])/g;
function bs(e) {
  if (e) {
    var t = e.t.style;
    var n = e.length;
    var r = 0;
    var i;
    var a;
    for ((e.t._gsap || J.core.getCache(e.t)).uncache = 1; r < n; r += 2) {
      a = e[r + 1];
      i = e[r];
      if (a) {
        t[i] = a;
      } else if (t[i]) {
        t.removeProperty(i.replace(ys, `-$1`).toLowerCase());
      }
    }
  }
}
function xs(e) {
  for (var t = gs.length, n = e.style, r = [], i = 0; i < t; i++) {
    r.push(gs[i], n[gs[i]]);
  }
  r.t = e;
  return r;
}
function Ss(e, t, n) {
  var r = [];
  for (var i = e.length, a = n ? 8 : 0, o; a < i; a += 2) {
    o = e[a];
    r.push(o, o in t ? t[o] : e[a + 1]);
  }
  r.t = e.t;
  return r;
}
var Cs = {
  left: 0,
  top: 0
};
function ws(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
  if (no(e)) {
    e = e(s);
  }
  if (to(e) && e.substr(0, 3) === `max`) {
    e = d + (e.charAt(4) === `=` ? Bo(`0${e.substr(3)}`, n) : 0);
  }
  var m = f ? f.time() : 0;
  var h;
  var g;
  var _;
  if (f) {
    f.seek(0);
  }
  if (!isNaN(e)) {
    e = +e;
  }
  if (ro(e)) {
    if (f) {
      e = J.utils.mapRange(f.scrollTrigger.start, f.scrollTrigger.end, 0, d, e);
    }
    if (o) {
      Ho(o, n, r, true);
    }
  } else {
    if (no(t)) {
      t = t(s);
    }
    var v = (e || `0`).split(` `);
    var y;
    var b;
    var x;
    var S;
    _ = Ji(t, s) || X;
    y = Do(_) || {};
    if ((!y || !y.left && !y.top) && wo(_).display === `none`) {
      S = _.style.display;
      _.style.display = `block`;
      y = Do(_);
      if (S) {
        _.style.display = S;
      } else {
        _.style.removeProperty(`display`);
      }
    }
    b = Bo(v[0], y[r.d]);
    x = Bo(v[1] || `0`, n);
    e = y[r.p] - c[r.p] - l + b + i - x;
    if (o) {
      Ho(o, x, r, n - x < 20 || o._isStart && x > 20);
    }
    n -= n - x;
  }
  if (p) {
    s[p] = e || -0.001;
    if (e < 0) {
      e = 0;
    }
  }
  if (a) {
    var C = e + n;
    var w = a._isStart;
    h = `scroll${r.d2}`;
    Ho(a, C, r, w && C > 20 || !w && (u ? Math.max(X[h], aa[h]) : a.parentNode[h]) <= C + 1);
    if (u) {
      c = Do(o);
      if (u) {
        a.style[r.op.p] = c[r.op.p] - r.op.m - a._offset + Co;
      }
    }
  }
  if (f && _) {
    h = Do(_);
    f.seek(d);
    g = Do(_);
    f._caScrollDist = h[r.p] - g[r.p];
    e = e / f._caScrollDist * d;
  }
  if (f) {
    f.seek(m);
  }
  if (f) {
    return e;
  } else {
    return Math.round(e);
  }
}
var Ts = /(webkit|moz|length|cssText|inset)/i;
function Es(e, t, n, r) {
  if (e.parentNode !== t) {
    var i = e.style;
    var a;
    var o;
    if (t === X) {
      e._stOrig = i.cssText;
      o = wo(e);
      for (a in o) {
        if (!+a && !Ts.test(a) && o[a] && typeof i[a] == `string` && a !== `0`) {
          i[a] = o[a];
        }
      }
      i.top = n;
      i.left = r;
    } else {
      i.cssText = e._stOrig;
    }
    J.core.getCache(e).uncache = 1;
    t.appendChild(e);
  }
}
function Ds(e, t, n) {
  var r = t;
  var i = r;
  return function (t) {
    var a = Math.round(e());
    if (a !== r && a !== i && Math.abs(a - r) > 3 && Math.abs(a - i) > 3) {
      t = a;
      if (n) {
        n();
      }
    }
    i = r;
    r = Math.round(t);
    return r;
  };
}
function Os(e, t, n) {
  var r = {
    [t.p]: `+=${n}`
  };
  J.set(e, r);
}
function ks(e, t) {
  var n = Xi(e, t);
  var r = `_scroll${t.p2}`;
  var i = function t(i, a, o, s, c) {
    var l = t.tween;
    var u = a.onComplete;
    var d = {};
    o ||= n();
    var f = Ds(n, o, function () {
      l.kill();
      t.tween = 0;
    });
    c = s && c || 0;
    s ||= i - o;
    if (l) {
      l.kill();
    }
    a[r] = i;
    a.inherit = false;
    a.modifiers = d;
    d[r] = function () {
      return f(o + s * l.ratio + c * l.ratio * l.ratio);
    };
    a.onUpdate = function () {
      q.cache++;
      if (t.tween) {
        ms();
      }
    };
    a.onComplete = function () {
      t.tween = 0;
      if (u) {
        u.call(l);
      }
    };
    l = t.tween = J.to(e, a);
    return l;
  };
  e[r] = n;
  n.wheelHandler = function () {
    return i.tween && i.tween.kill() && (i.tween = 0);
  };
  Po(e, `wheel`, n.wheelHandler);
  if (Q.isTouch) {
    Po(e, `touchmove`, n.wheelHandler);
  }
  return i;
}
var Q = function () {
  function e(t, n) {
    if (!ra && !e.register(J)) {
      console.warn(`Please gsap.registerPlugin(ScrollTrigger)`);
    }
    Da(this);
    this.init(t, n);
  }
  var t = e.prototype;
  t.init = function (t, n) {
    this.progress = this.start = 0;
    if (this.vars) {
      this.kill(true, true);
    }
    if (!Ra) {
      this.update = this.refresh = this.kill = Wa;
      return;
    }
    t = Eo(to(t) || ro(t) || t.nodeType ? {
      trigger: t
    } : t, Ro);
    var r = t;
    var i = r.onUpdate;
    var a = r.toggleClass;
    var o = r.id;
    var s = r.onToggle;
    var c = r.onRefresh;
    var l = r.scrub;
    var u = r.trigger;
    var d = r.pin;
    var f = r.pinSpacing;
    var p = r.invalidateOnRefresh;
    var m = r.anticipatePin;
    var h = r.onScrubComplete;
    var g = r.onSnapComplete;
    var _ = r.once;
    var v = r.snap;
    var y = r.pinReparent;
    var b = r.pinSpacer;
    var x = r.containerAnimation;
    var S = r.fastScrollEnd;
    var C = r.preventOverlaps;
    var w = t.horizontal || t.containerAnimation && t.horizontal !== false ? Ki : qi;
    var T = !l && l !== 0;
    var E = Ji(t.scroller || Y);
    var D = J.core.getCache(E);
    var O = Ja(E);
    var k = (`pinType` in t ? t.pinType : Ri(E, `pinType`) || O && `fixed`) === `fixed`;
    var A = [t.onEnter, t.onLeave, t.onEnterBack, t.onLeaveBack];
    var j = T && t.toggleActions.split(` `);
    var M = `markers` in t ? t.markers : Ro.markers;
    var ee = O ? 0 : parseFloat(wo(E)[`border${w.p2}${xo}`]) || 0;
    var N = this;
    var P = t.onRefreshInit && function () {
      return t.onRefreshInit(N);
    };
    var te = Za(E, O, w);
    var ne = Qa(E, O);
    var F = 0;
    var re = 0;
    var I = 0;
    var L = Xi(E, w);
    var ie;
    var R;
    var ae;
    var oe;
    var se;
    var z;
    var ce;
    var le;
    var B;
    var ue;
    var de;
    var fe;
    var pe;
    var me;
    var he;
    var ge;
    var _e;
    var ve;
    var V;
    var ye;
    var H;
    var be;
    var xe;
    var Se;
    var Ce;
    var we;
    var Te;
    var Ee;
    var De;
    var U;
    var Oe;
    var W;
    var ke;
    var Ae;
    var je;
    var Me;
    var Ne;
    var Pe;
    var Fe;
    N._startClamp = N._endClamp = false;
    N._dir = w;
    m *= 45;
    N.scroller = E;
    N.scroll = x ? x.time.bind(x) : L;
    oe = L();
    N.vars = t;
    n ||= t.animation;
    if (`refreshPriority` in t) {
      ya = 1;
      if (t.refreshPriority === -9999) {
        ps = N;
      }
    }
    D.tweenScroll = D.tweenScroll || {
      top: ks(E, qi),
      left: ks(E, Ki)
    };
    N.tweenTo = ie = D.tweenScroll[w.p];
    N.scrubDuration = function (e) {
      ke = ro(e) && e;
      if (ke) {
        if (W) {
          W.duration(e);
        } else {
          W = J.to(n, {
            ease: `expo`,
            totalProgress: `+=0`,
            inherit: false,
            duration: ke,
            paused: true,
            onComplete: function () {
              return h && h(N);
            }
          });
        }
      } else {
        if (W) {
          W.progress(1).kill();
        }
        W = 0;
      }
    };
    if (n) {
      n.vars.lazy = false;
      if (!n._initted || !!N.isReverted) {
        if (n.vars.immediateRender !== false && t.immediateRender !== false && n.duration()) {
          n.render(0, true, true);
        }
      }
      N.animation = n.pause();
      n.scrollTrigger = N;
      N.scrubDuration(l);
      U = 0;
      o ||= n.vars.id;
    }
    if (v) {
      if (!io(v) || v.push) {
        v = {
          snapTo: v
        };
      }
      if (`scrollBehavior` in X.style) {
        J.set(O ? [X, aa] : E, {
          scrollBehavior: `auto`
        });
      }
      q.forEach(function (e) {
        return no(e) && e.target === (O ? ia.scrollingElement || aa : E) && (e.smooth = false);
      });
      ae = no(v.snapTo) ? v.snapTo : v.snapTo === `labels` ? Ao(n) : v.snapTo === `labelsDirectional` ? Mo(n) : v.directional === false ? J.utils.snap(v.snapTo) : function (e, t) {
        return jo(v.snapTo)(e, Fa() - re < 500 ? 0 : t.direction);
      };
      Ae = v.duration || {
        min: 0.1,
        max: 2
      };
      Ae = io(Ae) ? la(Ae.min, Ae.max) : la(Ae, Ae);
      je = J.delayedCall(v.delay || ke / 2 || 0.1, function () {
        var e = L();
        var t = Fa() - re < 500;
        var r = ie.tween;
        if ((t || Math.abs(N.getVelocity()) < 10) && !r && !pa && F !== e) {
          var i = (e - z) / me;
          var a = n && !T ? n.totalProgress() : i;
          var o = t ? 0 : (a - Oe) / (Fa() - ua) * 1000 || 0;
          var s = J.utils.clamp(-i, 1 - i, so(o / 2) * o / 0.185);
          var c = i + (v.inertia === false ? 0 : s);
          var l;
          var u;
          var d = v;
          var f = d.onStart;
          var p = d.onInterrupt;
          var m = d.onComplete;
          l = ae(c, N);
          if (!ro(l)) {
            l = c;
          }
          u = Math.max(0, Math.round(z + l * me));
          if (e <= ce && e >= z && u !== e) {
            if (r && !r._initted && r.data <= so(u - e)) {
              return;
            }
            if (v.inertia === false) {
              s = l - i;
            }
            ie(u, {
              duration: Ae(so(Math.max(so(c - a), so(l - a)) * 0.185 / o / 0.05 || 0)),
              ease: v.ease || `power3`,
              data: so(u - e),
              onInterrupt: function () {
                return je.restart(true) && p && oo(N, p);
              },
              onComplete: function () {
                N.update();
                F = L();
                if (n && !T) {
                  if (W) {
                    W.resetTo(`totalProgress`, l, n._tTime / n._tDur);
                  } else {
                    n.progress(l);
                  }
                }
                U = Oe = n && !T ? n.totalProgress() : N.progress;
                if (g) {
                  g(N);
                }
                if (m) {
                  oo(N, m);
                }
              }
            }, e, s * me, u - e - s * me);
            if (f) {
              oo(N, f, ie.tween);
            }
          }
        } else if (N.isActive && F !== e) {
          je.restart(true);
        }
      }).pause();
    }
    if (o) {
      Uo[o] = N;
    }
    u = N.trigger = Ji(u || d !== true && d);
    Fe = u && u._gsap && u._gsap.stRevert;
    Fe &&= Fe(N);
    d = d === true ? u : Ji(d);
    if (to(a)) {
      a = {
        targets: u,
        className: a
      };
    }
    if (d) {
      if (f !== false && f !== bo) {
        f = !f && d.parentNode && d.parentNode.style && wo(d.parentNode).display === `flex` ? false : yo;
      }
      N.pin = d;
      R = J.core.getCache(d);
      if (R.spacer) {
        he = R.pinState;
      } else {
        if (b) {
          b = Ji(b);
          if (b && !b.nodeType) {
            b = b.current || b.nativeElement;
          }
          R.spacerIsNative = !!b;
          if (b) {
            R.spacerState = xs(b);
          }
        }
        R.spacer = ve = b || ia.createElement(`div`);
        ve.classList.add(`pin-spacer`);
        if (o) {
          ve.classList.add(`pin-spacer-${o}`);
        }
        R.pinState = he = xs(d);
      }
      if (t.force3D !== false) {
        J.set(d, {
          force3D: true
        });
      }
      N.spacer = ve = R.spacer;
      De = wo(d);
      Se = De[f + w.os2];
      ye = J.getProperty(d);
      H = J.quickSetter(d, w.a, Co);
      vs(d, ve, De);
      _e = xs(d);
    }
    if (M) {
      fe = io(M) ? Eo(M, Lo) : Lo;
      ue = Vo(`scroller-start`, o, E, w, fe, 0);
      de = Vo(`scroller-end`, o, E, w, fe, 0, ue);
      V = ue[`offset${w.op.d2}`];
      var Ie = Ji(Ri(E, `content`) || E);
      le = this.markerStart = Vo(`start`, o, Ie, w, fe, V, 0, x);
      B = this.markerEnd = Vo(`end`, o, Ie, w, fe, V, 0, x);
      if (x) {
        Pe = J.quickSetter([le, B], w.a, Co);
      }
      if (!k && (!Pi.length || Ri(E, `fixedMarkers`) !== true)) {
        To(O ? X : E);
        J.set([ue, de], {
          force3D: true
        });
        we = J.quickSetter(ue, w.a, Co);
        Ee = J.quickSetter(de, w.a, Co);
      }
    }
    if (x) {
      var Le = x.vars.onUpdate;
      var Re = x.vars.onUpdateParams;
      x.eventCallback(`onUpdate`, function () {
        N.update(0, 0, 1);
        if (Le) {
          Le.apply(x, Re || []);
        }
      });
    }
    N.previous = function () {
      return Z[Z.indexOf(N) - 1];
    };
    N.next = function () {
      return Z[Z.indexOf(N) + 1];
    };
    N.revert = function (e, t) {
      if (!t) {
        return N.kill(true);
      }
      var r = e !== false || !N.enabled;
      var i = fa;
      if (r !== N.isReverted) {
        if (r) {
          Me = Math.max(L(), N.scroll.rec || 0);
          I = N.progress;
          Ne = n && n.progress();
        }
        if (le) {
          [le, B, ue, de].forEach(function (e) {
            return e.style.display = r ? `none` : `block`;
          });
        }
        if (r) {
          fa = N;
          N.update(r);
        }
        if (d && (!y || !N.isActive)) {
          if (r) {
            _s(d, ve, he);
          } else {
            vs(d, ve, wo(d), Ce);
          }
        }
        if (!r) {
          N.update(r);
        }
        fa = i;
        N.isReverted = r;
      }
    };
    N.refresh = function (r, i, a, o) {
      if (!fa && !!N.enabled || !!i) {
        if (d && r && La) {
          Po(e, `scrollEnd`, Zo);
          return;
        }
        if (!is && P) {
          P(N);
        }
        fa = N;
        if (ie.tween && !a) {
          ie.tween.kill();
          ie.tween = 0;
        }
        if (W) {
          W.pause();
        }
        if (p && n) {
          n.revert({
            kill: false
          }).invalidate();
          if (n.getChildren) {
            n.getChildren(true, true, false).forEach(function (e) {
              return e.vars.immediateRender && e.render(0, true, true);
            });
          } else if (n.vars.immediateRender) {
            n.render(0, true, true);
          }
        }
        if (!N.isReverted) {
          N.revert(true, true);
        }
        N._subPinOffset = false;
        var s = te();
        var l = ne();
        var m = x ? x.duration() : $a(E, w);
        var h = me <= 0.01 || !me;
        var g = 0;
        var _ = o || 0;
        var v = io(a) ? a.end : t.end;
        var b = t.endTrigger || u;
        var S = io(a) ? a.start : t.start || (t.start === 0 || !u ? 0 : d ? `0 0` : `0 100%`);
        var C = N.pinnedContainer = t.pinnedContainer && Ji(t.pinnedContainer, N);
        var D = u && Math.max(0, Z.indexOf(N)) || 0;
        var A = D;
        var j;
        var R;
        var ae;
        var fe;
        var V;
        var H;
        var Se;
        var we;
        var Ee;
        var De;
        var U;
        var Oe;
        var ke;
        for (M && io(a) && (Oe = J.getProperty(ue, w.p), ke = J.getProperty(de, w.p)); A-- > 0;) {
          H = Z[A];
          if (!H.end && !H.refresh(0, 1)) {
            fa = N;
          }
          Se = H.pin;
          if (Se && (Se === u || Se === d || Se === C) && !H.isReverted) {
            De ||= [];
            De.unshift(H);
            H.revert(true, true);
          }
          if (H !== Z[A]) {
            D--;
            A--;
          }
        }
        if (no(S)) {
          S = S(N);
        }
        S = za(S, `start`, N);
        z = ws(S, u, s, w, L(), le, ue, N, l, ee, k, m, x, N._startClamp && `_startClamp`) || (d ? -0.001 : 0);
        if (no(v)) {
          v = v(N);
        }
        if (to(v) && !v.indexOf(`+=`)) {
          if (~v.indexOf(` `)) {
            v = (to(S) ? S.split(` `)[0] : ``) + v;
          } else {
            g = Bo(v.substr(2), s);
            v = to(S) ? S : (x ? J.utils.mapRange(0, x.duration(), x.scrollTrigger.start, x.scrollTrigger.end, z) : z) + g;
            b = u;
          }
        }
        v = za(v, `end`, N);
        ce = Math.max(z, ws(v || (b ? `100% 0` : m), b, s, w, L() + g, B, de, N, l, ee, k, m, x, N._endClamp && `_endClamp`)) || -0.001;
        g = 0;
        A = D;
        while (A--) {
          H = Z[A] || {};
          Se = H.pin;
          if (Se && H.start - H._pinPush <= z && !x && H.end > 0) {
            j = H.end - (N._startClamp ? Math.max(0, H.start) : H.start);
            if ((Se === u && H.start - H._pinPush < z || Se === C) && isNaN(S)) {
              g += j * (1 - H.progress);
            }
            if (Se === d) {
              _ += j;
            }
          }
        }
        z += g;
        ce += g;
        if (N._startClamp) {
          N._startClamp += g;
        }
        if (N._endClamp && !is) {
          N._endClamp = ce || -0.001;
          ce = Math.min(ce, $a(E, w));
        }
        me = ce - z || (z -= 0.01) && 0.001;
        if (h) {
          I = J.utils.clamp(0, 1, J.utils.normalize(z, ce, Me));
        }
        N._pinPush = _;
        if (le && g) {
          j = {};
          j[w.a] = `+=${g}`;
          if (C) {
            j[w.p] = `-=${L()}`;
          }
          J.set([le, B], j);
        }
        if (d && (!Ma || !(N.end >= $a(E, w)))) {
          j = wo(d);
          fe = w === qi;
          ae = L();
          be = parseFloat(ye(w.a)) + _;
          if (!m && ce > 1) {
            U = (O ? ia.scrollingElement || aa : E).style;
            U = {
              style: U,
              value: U[`overflow${w.a.toUpperCase()}`]
            };
            if (O && wo(X)[`overflow${w.a.toUpperCase()}`] !== `scroll`) {
              U.style[`overflow${w.a.toUpperCase()}`] = `scroll`;
            }
          }
          vs(d, ve, j);
          _e = xs(d);
          R = Do(d, true);
          we = k && Xi(E, fe ? Ki : qi)();
          if (f) {
            Ce = [f + w.os2, me + _ + Co];
            Ce.t = ve;
            A = f === yo ? Oo(d, w) + me + _ : 0;
            if (A) {
              Ce.push(w.d, A + Co);
              if (ve.style.flexBasis !== `auto`) {
                ve.style.flexBasis = A + Co;
              }
            }
            bs(Ce);
            if (C) {
              Z.forEach(function (e) {
                if (e.pin === C && e.vars.pinSpacing !== false) {
                  e._subPinOffset = true;
                }
              });
            }
            if (k) {
              L(Me);
            }
          } else {
            A = Oo(d, w);
            if (A && ve.style.flexBasis !== `auto`) {
              ve.style.flexBasis = A + Co;
            }
          }
          if (k) {
            V = {
              top: R.top + (fe ? ae - z : we) + Co,
              left: R.left + (fe ? we : ae - z) + Co,
              boxSizing: `border-box`,
              position: `fixed`
            };
            V[po] = V[`max${xo}`] = Math.ceil(R.width) + Co;
            V[mo] = V[`max${So}`] = Math.ceil(R.height) + Co;
            V[bo] = V[bo + _o] = V[bo + ho] = V[bo + vo] = V[bo + go] = `0`;
            V[yo] = j[yo];
            V[yo + _o] = j[yo + _o];
            V[yo + ho] = j[yo + ho];
            V[yo + vo] = j[yo + vo];
            V[yo + go] = j[yo + go];
            ge = Ss(he, V, y);
            if (is) {
              L(0);
            }
          }
          if (n) {
            Ee = n._initted;
            ba(1);
            n.render(n.duration(), true, true);
            xe = ye(w.a) - be + me + _;
            Te = Math.abs(me - xe) > 1;
            if (k && Te) {
              ge.splice(ge.length - 2, 2);
            }
            n.render(0, true, true);
            if (!Ee) {
              n.invalidate(true);
            }
            if (!n.parent) {
              n.totalTime(n.totalTime());
            }
            ba(0);
          } else {
            xe = me;
          }
          if (U) {
            if (U.value) {
              U.style[`overflow${w.a.toUpperCase()}`] = U.value;
            } else {
              U.style.removeProperty(`overflow-${w.a}`);
            }
          }
        } else if (u && L() && !x) {
          for (R = u.parentNode; R && R !== X;) {
            if (R._pinOffset) {
              z -= R._pinOffset;
              ce -= R._pinOffset;
            }
            R = R.parentNode;
          }
        }
        if (De) {
          De.forEach(function (e) {
            return e.revert(false, true);
          });
        }
        N.start = z;
        N.end = ce;
        oe = se = is ? Me : L();
        if (!x && !is) {
          if (oe < Me) {
            L(Me);
          }
          N.scroll.rec = 0;
        }
        N.revert(false, true);
        re = Fa();
        if (je) {
          F = -1;
          je.restart(true);
        }
        fa = 0;
        if (n && T && (n._initted || Ne) && n.progress() !== Ne) {
          n.progress(Ne || 0, true).render(n.time(), true, true);
        }
        if (h || I !== N.progress || x || p || n && !n._initted) {
          if (n && !T && (n._initted || I || n.vars.immediateRender !== false)) {
            n.totalProgress(x && z < -0.001 && !I ? J.utils.normalize(z, ce, 0) : I, true);
          }
          N.progress = h || (oe - z) / me === I ? 0 : I;
        }
        if (d && f) {
          ve._pinOffset = Math.round(N.progress * xe);
        }
        if (W) {
          W.invalidate();
        }
        if (!isNaN(Oe)) {
          Oe -= J.getProperty(ue, w.p);
          ke -= J.getProperty(de, w.p);
          Os(ue, w, Oe);
          Os(le, w, Oe - (o || 0));
          Os(de, w, ke);
          Os(B, w, ke - (o || 0));
        }
        if (h && !is) {
          N.update();
        }
        if (c && !is && !pe) {
          pe = true;
          c(N);
          pe = false;
        }
      }
    };
    N.getVelocity = function () {
      return (L() - se) / (Fa() - ua) * 1000 || 0;
    };
    N.endAnimation = function () {
      ao(N.callbackAnimation);
      if (n) {
        if (W) {
          W.progress(1);
        } else if (n.paused()) {
          if (!T) {
            ao(n, N.direction < 0, 1);
          }
        } else {
          ao(n, n.reversed());
        }
      }
    };
    N.labelToScroll = function (e) {
      return n && n.labels && (z || N.refresh() || z) + n.labels[e] / n.duration() * me || 0;
    };
    N.getTrailing = function (e) {
      var t = Z.indexOf(N);
      var n = N.direction > 0 ? Z.slice(0, t).reverse() : Z.slice(t + 1);
      return (to(e) ? n.filter(function (t) {
        return t.vars.preventOverlaps === e;
      }) : n).filter(function (e) {
        if (N.direction > 0) {
          return e.end <= z;
        } else {
          return e.start >= ce;
        }
      });
    };
    N.update = function (e, t, r) {
      if (!x || !!r || !!e) {
        var o = is === true ? Me : N.scroll();
        var c = e ? 0 : (o - z) / me;
        var u = c < 0 ? 0 : c > 1 ? 1 : c || 0;
        var p = N.progress;
        var h;
        var g;
        var b;
        var D;
        var O;
        var M;
        var ee;
        var P;
        if (t) {
          se = oe;
          oe = x ? L() : o;
          if (v) {
            Oe = U;
            U = n && !T ? n.totalProgress() : u;
          }
        }
        if (m && d && !fa && !Pa && La) {
          if (!u && z < o + (o - se) / (Fa() - ua) * m) {
            u = 0.0001;
          } else if (u === 1 && ce > o + (o - se) / (Fa() - ua) * m) {
            u = 0.9999;
          }
        }
        if (u !== p && N.enabled) {
          h = N.isActive = !!u && u < 1;
          g = !!p && p < 1;
          M = h !== g;
          O = M || !!u != !!p;
          N.direction = u > p ? 1 : -1;
          N.progress = u;
          if (O && !fa) {
            b = u && !p ? 0 : u === 1 ? 1 : p === 1 ? 2 : 3;
            if (T) {
              D = !M && j[b + 1] !== `none` && j[b + 1] || j[b];
              P = n && (D === `complete` || D === `reset` || D in n);
            }
          }
          if (C && (M || P) && (P || l || !n)) {
            if (no(C)) {
              C(N);
            } else {
              N.getTrailing(C).forEach(function (e) {
                return e.endAnimation();
              });
            }
          }
          if (!T) {
            if (W && !fa && !Pa) {
              if (W._dp._time - W._start !== W._time) {
                W.render(W._dp._time - W._start);
              }
              if (W.resetTo) {
                W.resetTo(`totalProgress`, u, n._tTime / n._tDur);
              } else {
                W.vars.totalProgress = u;
                W.invalidate().restart();
              }
            } else if (n) {
              n.totalProgress(u, !!fa && (!!re || !!e));
            }
          }
          if (d) {
            if (e && f) {
              ve.style[f + w.os2] = Se;
            }
            if (!k) {
              H(Ga(be + xe * u));
            } else if (O) {
              ee = !e && u > p && ce + 1 > o && o + 1 >= $a(E, w);
              if (y) {
                if (!e && (h || ee)) {
                  var te = Do(d, true);
                  var ne = o - z;
                  Es(d, X, te.top + (w === qi ? ne : 0) + Co, te.left + (w === qi ? 0 : ne) + Co);
                } else {
                  Es(d, ve);
                }
              }
              bs(h || ee ? ge : _e);
              if (!Te || !(u < 1) || !h) {
                H(be + (u === 1 && !ee ? xe : 0));
              }
            }
          }
          if (v && !ie.tween && !fa && !Pa) {
            je.restart(true);
          }
          if (a && (M || _ && u && (u < 1 || !Na))) {
            ca(a.targets).forEach(function (e) {
              return e.classList[h || _ ? `add` : `remove`](a.className);
            });
          }
          if (i && !T && !e) {
            i(N);
          }
          if (O && !fa) {
            if (T) {
              if (P) {
                if (D === `complete`) {
                  n.pause().totalProgress(1);
                } else if (D === `reset`) {
                  n.restart(true).pause();
                } else if (D === `restart`) {
                  n.restart(true);
                } else {
                  n[D]();
                }
              }
              if (i) {
                i(N);
              }
            }
            if (M || !Na) {
              if (s && M) {
                oo(N, s);
              }
              if (A[b]) {
                oo(N, A[b]);
              }
              if (_) {
                if (u === 1) {
                  N.kill(false, 1);
                } else {
                  A[b] = 0;
                }
              }
              if (!M) {
                b = u === 1 ? 1 : 3;
                if (A[b]) {
                  oo(N, A[b]);
                }
              }
            }
            if (S && !h && Math.abs(N.getVelocity()) > (ro(S) ? S : 2500)) {
              ao(N.callbackAnimation);
              if (W) {
                W.progress(1);
              } else {
                ao(n, D === `reverse` ? 1 : !u, 1);
              }
            }
          } else if (T && i && !fa) {
            i(N);
          }
        }
        if (Ee) {
          var F = x ? o / x.duration() * (x._caScrollDist || 0) : o;
          we(F + +!!ue._isFlipped);
          Ee(F);
        }
        if (Pe) {
          Pe(-o / x.duration() * (x._caScrollDist || 0));
        }
      }
    };
    N.enable = function (t, n) {
      if (!N.enabled) {
        N.enabled = true;
        Po(E, `resize`, Jo);
        if (!O) {
          Po(E, `scroll`, Ko);
        }
        if (P) {
          Po(e, `refreshInit`, P);
        }
        if (t !== false) {
          N.progress = I = 0;
          oe = se = F = L();
        }
        if (n !== false) {
          N.refresh();
        }
      }
    };
    N.getTween = function (e) {
      if (e && ie) {
        return ie.tween;
      } else {
        return W;
      }
    };
    N.setPositions = function (e, t, n, r) {
      if (x) {
        var i = x.scrollTrigger;
        var a = x.duration();
        var o = i.end - i.start;
        e = i.start + o * e / a;
        t = i.start + o * t / a;
      }
      N.refresh(false, false, {
        start: Ba(e, n && !!N._startClamp),
        end: Ba(t, n && !!N._endClamp)
      }, r);
      N.update();
    };
    N.adjustPinSpacing = function (e) {
      if (Ce && e) {
        var t = Ce.indexOf(w.d) + 1;
        Ce[t] = parseFloat(Ce[t]) + e + Co;
        Ce[1] = parseFloat(Ce[1]) + e + Co;
        bs(Ce);
      }
    };
    N.disable = function (t, n) {
      if (t !== false) {
        N.revert(true, true);
      }
      if (N.enabled && (N.enabled = N.isActive = false, n || W && W.pause(), Me = 0, R && (R.uncache = 1), P && Fo(e, `refreshInit`, P), je && (je.pause(), ie.tween && ie.tween.kill() && (ie.tween = 0)), !O)) {
        for (var r = Z.length; r--;) {
          if (Z[r].scroller === E && Z[r] !== N) {
            return;
          }
        }
        Fo(E, `resize`, Jo);
        if (!O) {
          Fo(E, `scroll`, Ko);
        }
      }
    };
    N.kill = function (e, r) {
      N.disable(e, r);
      if (W && !r) {
        W.kill();
      }
      if (o) {
        delete Uo[o];
      }
      var i = Z.indexOf(N);
      if (i >= 0) {
        Z.splice(i, 1);
      }
      if (i === ha && fs > 0) {
        ha--;
      }
      i = 0;
      Z.forEach(function (e) {
        return e.scroller === N.scroller && (i = 1);
      });
      if (!i && !is) {
        N.scroll.rec = 0;
      }
      if (n) {
        n.scrollTrigger = null;
        if (e) {
          n.revert({
            kill: false
          });
        }
        if (!r) {
          n.kill();
        }
      }
      if (le) {
        [le, B, ue, de].forEach(function (e) {
          return e.parentNode && e.parentNode.removeChild(e);
        });
      }
      if (ps === N) {
        ps = 0;
      }
      if (d) {
        if (R) {
          R.uncache = 1;
        }
        i = 0;
        Z.forEach(function (e) {
          return e.pin === d && i++;
        });
        if (!i) {
          R.spacer = 0;
        }
      }
      if (t.onKill) {
        t.onKill(N);
      }
    };
    Z.push(N);
    N.enable(false, false);
    if (Fe) {
      Fe(N);
    }
    if (n && n.add && !me) {
      var ze = N.update;
      N.update = function () {
        N.update = ze;
        q.cache++;
        if (!z && !ce) {
          N.refresh();
        }
      };
      J.delayedCall(0.01, N.update);
      me = 0.01;
      z = ce = 0;
    } else {
      N.refresh();
    }
    if (d) {
      ss();
    }
  };
  e.register = function (t) {
    ra ||= (J = t || qa(), Ka() && window.document && e.enable(), Ra);
    return ra;
  };
  e.defaults = function (e) {
    if (e) {
      for (var t in e) {
        Ro[t] = e[t];
      }
    }
    return Ro;
  };
  e.disable = function (e, t) {
    Ra = 0;
    Z.forEach(function (n) {
      return n[t ? `kill` : `disable`](e);
    });
    Fo(Y, `wheel`, Ko);
    Fo(ia, `scroll`, Ko);
    clearInterval(da);
    Fo(ia, `touchcancel`, Wa);
    Fo(X, `touchstart`, Wa);
    No(Fo, ia, `pointerdown,touchstart,mousedown`, Ha);
    No(Fo, ia, `pointerup,touchend,mouseup`, Ua);
    sa.kill();
    eo(Fo);
    for (var n = 0; n < q.length; n += 3) {
      Io(Fo, q[n], q[n + 1]);
      Io(Fo, q[n], q[n + 2]);
    }
  };
  e.enable = function () {
    Y = window;
    ia = document;
    aa = ia.documentElement;
    X = ia.body;
    if (J) {
      ca = J.utils.toArray;
      la = J.utils.clamp;
      Da = J.core.context || Wa;
      ba = J.core.suppressOverwrites || Wa;
      Oa = Y.history.scrollRestoration || `auto`;
      ds = Y.pageYOffset || 0;
      J.core.globals(`ScrollTrigger`, e);
      if (X) {
        Ra = 1;
        ka = document.createElement(`div`);
        ka.style.height = `100vh`;
        ka.style.position = `absolute`;
        cs();
        Va();
        na.register(J);
        e.isTouch = na.isTouch;
        Ea = na.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent);
        Ca = na.isTouch === 1;
        Po(Y, `wheel`, Ko);
        oa = [Y, ia, aa, X];
        if (J.matchMedia) {
          e.matchMedia = function (e) {
            var t = J.matchMedia();
            var n;
            for (n in e) {
              t.add(n, e[n]);
            }
            return t;
          };
          J.addEventListener(`matchMediaInit`, function () {
            ts();
            ns();
          });
          J.addEventListener(`matchMediaRevert`, function () {
            return es();
          });
          J.addEventListener(`matchMedia`, function () {
            us(0, 1);
            Qo(`matchMedia`);
          });
          J.matchMedia().add(`(orientation: portrait)`, function () {
            qo();
            return qo;
          });
        } else {
          console.warn(`Requires GSAP 3.11.0 or later`);
        }
        qo();
        Po(ia, `scroll`, Ko);
        var t = X.hasAttribute(`style`);
        var n = X.style;
        var r = n.borderTopStyle;
        var i = J.core.Animation.prototype;
        var a;
        var o;
        if (!i.revert) {
          Object.defineProperty(i, "revert", {
            value: function () {
              return this.time(-0.01, true);
            }
          });
        }
        n.borderTopStyle = `solid`;
        a = Do(X);
        qi.m = Math.round(a.top + qi.sc()) || 0;
        Ki.m = Math.round(a.left + Ki.sc()) || 0;
        if (r) {
          n.borderTopStyle = r;
        } else {
          n.removeProperty(`border-top-style`);
        }
        if (!t) {
          X.setAttribute(`style`, ``);
          X.removeAttribute(`style`);
        }
        da = setInterval(Go, 250);
        J.delayedCall(0.5, function () {
          return Pa = 0;
        });
        Po(ia, `touchcancel`, Wa);
        Po(X, `touchstart`, Wa);
        No(Po, ia, `pointerdown,touchstart,mousedown`, Ha);
        No(Po, ia, `pointerup,touchend,mouseup`, Ua);
        ma = J.utils.checkPrefix(`transform`);
        gs.push(ma);
        ra = Fa();
        sa = J.delayedCall(0.2, us).pause();
        va = [ia, `visibilitychange`, function () {
          var e = Y.innerWidth;
          var t = Y.innerHeight;
          if (ia.hidden) {
            ga = e;
            _a = t;
          } else if (ga !== e || _a !== t) {
            Jo();
          }
        }, ia, `DOMContentLoaded`, us, Y, `load`, us, Y, `resize`, Jo];
        eo(Po);
        Z.forEach(function (e) {
          return e.enable(0, 1);
        });
        o = 0;
        for (; o < q.length; o += 3) {
          Io(Fo, q[o], q[o + 1]);
          Io(Fo, q[o], q[o + 2]);
        }
      } else if (ia) {
        ia.addEventListener(`DOMContentLoaded`, function t() {
          e.enable();
          ia.removeEventListener(`DOMContentLoaded`, t);
        });
      }
    }
  };
  e.config = function (t) {
    if (`limitCallbacks` in t) {
      Na = !!t.limitCallbacks;
    }
    var n = t.syncInterval;
    if (!n || !clearInterval(da)) {
      if (da = n) {
        setInterval(Go, n);
      }
    }
    if (`ignoreMobileResize` in t) {
      Ca = e.isTouch === 1 && t.ignoreMobileResize;
    }
    if (`autoRefreshEvents` in t) {
      if (!eo(Fo)) {
        eo(Po, t.autoRefreshEvents || `none`);
      }
      xa = `${t.autoRefreshEvents}`.indexOf(`resize`) === -1;
    }
  };
  e.scrollerProxy = function (e, t) {
    var n = Ji(e);
    var r = q.indexOf(n);
    var i = Ja(n);
    if (~r) {
      q.splice(r, i ? 6 : 2);
    }
    if (t) {
      if (i) {
        Pi.unshift(Y, t, X, t, aa, t);
      } else {
        Pi.unshift(n, t);
      }
    }
  };
  e.clearMatchMedia = function (e) {
    Z.forEach(function (t) {
      return t._ctx && t._ctx.query === e && t._ctx.kill(true, true);
    });
  };
  e.isInViewport = function (e, t, n) {
    var r = (to(e) ? Ji(e) : e).getBoundingClientRect();
    var i = r[n ? po : mo] * t || 0;
    if (n) {
      return r.right - i > 0 && r.left + i < Y.innerWidth;
    } else {
      return r.bottom - i > 0 && r.top + i < Y.innerHeight;
    }
  };
  e.positionInViewport = function (e, t, n) {
    if (to(e)) {
      e = Ji(e);
    }
    var r = e.getBoundingClientRect();
    var i = r[n ? po : mo];
    var a = t == null ? i / 2 : t in zo ? zo[t] * i : ~t.indexOf(`%`) ? parseFloat(t) * i / 100 : parseFloat(t) || 0;
    if (n) {
      return (r.left + a) / Y.innerWidth;
    } else {
      return (r.top + a) / Y.innerHeight;
    }
  };
  e.killAll = function (e) {
    Z.slice(0).forEach(function (e) {
      return e.vars.id !== `ScrollSmoother` && e.kill();
    });
    if (e !== true) {
      var t = Yo.killAll || [];
      Yo = {};
      t.forEach(function (e) {
        return e();
      });
    }
  };
  return e;
}();
Q.version = `3.15.0`;
Q.saveStyles = function (e) {
  if (e) {
    return ca(e).forEach(function (e) {
      if (e && e.style) {
        var t = $o.indexOf(e);
        if (t >= 0) {
          $o.splice(t, 5);
        }
        $o.push(e, e.style.cssText, e.getBBox && e.getAttribute(`transform`), J.core.getCache(e), Da());
      }
    });
  } else {
    return $o;
  }
};
Q.revert = function (e, t) {
  return ns(!e, t);
};
Q.create = function (e, t) {
  return new Q(e, t);
};
Q.refresh = function (e) {
  if (e) {
    return Jo(true);
  } else {
    return (ra || Q.register()) && us(true);
  }
};
Q.update = function (e) {
  return ++q.cache && ms(e === true ? 2 : 0);
};
Q.clearScrollMemory = rs;
Q.maxScroll = function (e, t) {
  return $a(e, t ? Ki : qi);
};
Q.getScrollFunc = function (e, t) {
  return Xi(Ji(e), t ? Ki : qi);
};
Q.getById = function (e) {
  return Uo[e];
};
Q.getAll = function () {
  return Z.filter(function (e) {
    return e.vars.id !== `ScrollSmoother`;
  });
};
Q.isScrolling = function () {
  return !!La;
};
Q.snapDirectional = jo;
Q.addEventListener = function (e, t) {
  var n = Yo[e] ||= [];
  if (!~n.indexOf(t)) {
    n.push(t);
  }
};
Q.removeEventListener = function (e, t) {
  var n = Yo[e];
  var r = n && n.indexOf(t);
  if (r >= 0) {
    n.splice(r, 1);
  }
};
Q.batch = function (e, t) {
  var n = [];
  var r = {};
  var i = t.interval || 0.016;
  var a = t.batchMax || 1000000000;
  function o(e, t) {
    var n = [];
    var r = [];
    var o = J.delayedCall(i, function () {
      t(n, r);
      n = [];
      r = [];
    }).pause();
    return function (e) {
      if (!n.length) {
        o.restart(true);
      }
      n.push(e.trigger);
      r.push(e);
      if (a <= n.length) {
        o.progress(1);
      }
    };
  }
  var s;
  for (s in t) {
    r[s] = s.substr(0, 2) === `on` && no(t[s]) && s !== `onRefreshInit` ? o(s, t[s]) : t[s];
  }
  if (no(a)) {
    a = a();
    Po(Q, `refresh`, function () {
      return a = t.batchMax();
    });
  }
  ca(e).forEach(function (e) {
    var t = {};
    for (s in r) {
      t[s] = r[s];
    }
    t.trigger = e;
    n.push(Q.create(t));
  });
  return n;
};
function As(e, t, n, r) {
  if (t > r) {
    e(r);
  } else if (t < 0) {
    e(0);
  }
  if (n > r) {
    return (r - t) / (n - t);
  } else if (n < 0) {
    return t / (t - n);
  } else {
    return 1;
  }
}
var js = function e(t, n) {
  if (n === true) {
    t.style.removeProperty(`touch-action`);
  } else {
    t.style.touchAction = n === true ? `auto` : n ? `pan-${n}${na.isTouch ? ` pinch-zoom` : ``}` : `none`;
  }
  if (t === aa) {
    e(X, n);
  }
};
var Ms = {
  auto: 1,
  scroll: 1
};
function Ns(e) {
  var t = e.event;
  var n = e.target;
  var r = e.axis;
  var i = (t.changedTouches ? t.changedTouches[0] : t).target;
  var a = i._gsap || J.core.getCache(i);
  var o = Fa();
  var s;
  if (!a._isScrollT || o - a._isScrollT > 2000) {
    while (i && i !== X && (i.scrollHeight <= i.clientHeight && i.scrollWidth <= i.clientWidth || !Ms[(s = wo(i)).overflowY] && !Ms[s.overflowX])) {
      i = i.parentNode;
    }
    a._isScroll = i && i !== n && !Ja(i) && (Ms[(s = wo(i)).overflowY] || Ms[s.overflowX]);
    a._isScrollT = o;
  }
  if (a._isScroll || r === `x`) {
    t.stopPropagation();
    t._gsapAllow = true;
  }
}
function Ps(e, t, n, r) {
  return na.create({
    target: e,
    capture: true,
    debounce: false,
    lockAxis: true,
    type: t,
    onWheel: r &&= Ns,
    onPress: r,
    onDrag: r,
    onScroll: r,
    onEnable: function () {
      return n && Po(ia, na.eventTypes[0], Ls, false, true);
    },
    onDisable: function () {
      return Fo(ia, na.eventTypes[0], Ls, true);
    }
  });
}
var Fs = /(input|label|select|textarea)/i;
var Is;
function Ls(e) {
  var t = Fs.test(e.target.tagName);
  if (t || Is) {
    e._gsapAllow = true;
    Is = t;
  }
}
function Rs(e) {
  if (!io(e)) {
    e = {};
  }
  e.preventDefault = e.isNormalizer = e.allowClicks = true;
  e.type ||= `wheel,touch`;
  e.debounce = !!e.debounce;
  e.id = e.id || `normalizer`;
  var t = e;
  var n = t.normalizeScrollX;
  var r = t.momentum;
  var i = t.allowNestedScroll;
  var a = t.onRelease;
  var o;
  var s;
  var c = Ji(e.target) || aa;
  var l = J.core.globals().ScrollSmoother;
  var u = l && l.get();
  var d = Ea && (e.content && Ji(e.content) || u && e.content !== false && !u.smooth() && u.content());
  var f = Xi(c, qi);
  var p = Xi(c, Ki);
  var m = 1;
  var h = (na.isTouch && Y.visualViewport ? Y.visualViewport.scale * Y.visualViewport.width : Y.outerWidth) / Y.innerWidth;
  var g = 0;
  var _ = no(r) ? function () {
    return r(o);
  } : function () {
    return r || 2.8;
  };
  var v;
  var y;
  var b = Ps(c, e.type, true, i);
  function x() {
    return y = false;
  }
  var S = Wa;
  var C = Wa;
  function w() {
    s = $a(c, qi);
    C = la(+!!Ea, s);
    if (n) {
      S = la(0, $a(c, Ki));
    }
    v = as;
  }
  function T() {
    d._gsap.y = `${Ga(parseFloat(d._gsap.y) + f.offset)}px`;
    d.style.transform = `matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ${parseFloat(d._gsap.y)}, 0, 1)`;
    f.offset = f.cacheID = 0;
  }
  function E() {
    if (y) {
      requestAnimationFrame(x);
      var e = Ga(o.deltaY / 2);
      var t = C(f.v - e);
      if (d && t !== f.v + f.offset) {
        f.offset = t - f.v;
        var n = Ga((parseFloat(d && d._gsap.y) || 0) - f.offset);
        d.style.transform = `matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ${n}, 0, 1)`;
        d._gsap.y = `${n}px`;
        f.cacheID = q.cache;
        ms();
      }
      return true;
    }
    if (f.offset) {
      T();
    }
    y = true;
  }
  var D;
  var O;
  var k;
  var A;
  function j() {
    w();
    if (D.isActive() && D.vars.scrollY > s) {
      if (f() > s) {
        if (D.progress(1)) {
          f(s);
        }
      } else {
        D.resetTo(`scrollY`, s);
      }
    }
  }
  if (d) {
    J.set(d, {
      y: `+=0`
    });
  }
  e.ignoreCheck = function (e) {
    return Ea && e.type === `touchmove` && E(e) || m > 1.05 && e.type !== `touchstart` || o.isGesturing || e.touches && e.touches.length > 1;
  };
  e.onPress = function () {
    y = false;
    var e = m;
    m = Ga((Y.visualViewport && Y.visualViewport.scale || 1) / h);
    D.pause();
    if (e !== m) {
      js(c, m > 1.01 ? true : n ? false : `x`);
    }
    O = p();
    k = f();
    w();
    v = as;
  };
  e.onRelease = e.onGestureStart = function (e, t) {
    if (f.offset) {
      T();
    }
    if (!t) {
      A.restart(true);
    } else {
      q.cache++;
      var r = _();
      var i;
      var o;
      if (n) {
        i = p();
        o = i + r * 0.05 * -e.velocityX / 0.227;
        r *= As(p, i, o, $a(c, Ki));
        D.vars.scrollX = S(o);
      }
      i = f();
      o = i + r * 0.05 * -e.velocityY / 0.227;
      r *= As(f, i, o, $a(c, qi));
      D.vars.scrollY = C(o);
      D.invalidate().duration(r).play(0.01);
      if (Ea && D.vars.scrollY >= s || i >= s - 1) {
        J.to({}, {
          onUpdate: j,
          duration: r
        });
      }
    }
    if (a) {
      a(e);
    }
  };
  e.onWheel = function () {
    if (D._ts) {
      D.pause();
    }
    if (Fa() - g > 1000) {
      v = 0;
      g = Fa();
    }
  };
  e.onChange = function (e, t, r, i, a) {
    if (as !== v) {
      w();
    }
    if (t && n) {
      p(S(i[2] === t ? O + (e.startX - e.x) : p() + t - i[1]));
    }
    if (r) {
      if (f.offset) {
        T();
      }
      var o = a[2] === r;
      var s = o ? k + e.startY - e.y : f() + r - a[1];
      var c = C(s);
      if (o && s !== c) {
        k += c - s;
      }
      f(c);
    }
    if (r || t) {
      ms();
    }
  };
  e.onEnable = function () {
    js(c, n ? false : `x`);
    Q.addEventListener(`refresh`, j);
    Po(Y, `resize`, j);
    f.smooth &&= (f.target.style.scrollBehavior = `auto`, p.smooth = false);
    b.enable();
  };
  e.onDisable = function () {
    js(c, true);
    Fo(Y, `resize`, j);
    Q.removeEventListener(`refresh`, j);
    b.kill();
  };
  e.lockAxis = e.lockAxis !== false;
  o = new na(e);
  o.iOS = Ea;
  if (Ea && !f()) {
    f(1);
  }
  if (Ea) {
    J.ticker.add(Wa);
  }
  A = o._dc;
  D = J.to(o, {
    ease: `power4`,
    paused: true,
    inherit: false,
    scrollX: n ? `+=0.1` : `+=0`,
    scrollY: `+=0.1`,
    modifiers: {
      scrollY: Ds(f, f(), function () {
        return D.pause();
      })
    },
    onUpdate: ms,
    onComplete: A.vars.onComplete
  });
  return o;
}
Q.sort = function (e) {
  if (no(e)) {
    return Z.sort(e);
  }
  var t = Y.pageYOffset || 0;
  Q.getAll().forEach(function (e) {
    return e._sortY = e.trigger ? t + e.trigger.getBoundingClientRect().top : e.start + Y.innerHeight;
  });
  return Z.sort(e || function (e, t) {
    return (e.vars.refreshPriority || 0) * -1000000 + (e.vars.containerAnimation ? 1000000 : e._sortY) - ((t.vars.containerAnimation ? 1000000 : t._sortY) + (t.vars.refreshPriority || 0) * -1000000);
  });
};
Q.observe = function (e) {
  return new na(e);
};
Q.normalizeScroll = function (e) {
  if (e === undefined) {
    return Sa;
  }
  if (e === true && Sa) {
    return Sa.enable();
  }
  if (e === false) {
    if (Sa) {
      Sa.kill();
    }
    Sa = e;
    return;
  }
  var t = e instanceof na ? e : Rs(e);
  if (Sa && Sa.target === t.target) {
    Sa.kill();
  }
  if (Ja(t.target)) {
    Sa = t;
  }
  return t;
};
Q.core = {
  _getVelocityProp: Zi,
  _inputObserver: Ps,
  _scrollers: q,
  _proxies: Pi,
  bridge: {
    ss: function () {
      if (!La) {
        Qo(`scrollStart`);
      }
      La = Fa();
    },
    ref: function () {
      return fa;
    }
  }
};
if (qa()) {
  J.registerPlugin(Q);
}
var zs = `1.3.23`;
function Bs(e, t, n) {
  return Math.max(e, Math.min(t, n));
}
function Vs(e, t, n) {
  return (1 - n) * e + n * t;
}
function Hs(e, t, n, r) {
  return Vs(e, t, 1 - Math.exp(-n * r));
}
function Us(e, t) {
  return (e % t + t) % t;
}
var Ws = class {
  isRunning = false;
  value = 0;
  from = 0;
  to = 0;
  currentTime = 0;
  lerp;
  duration;
  easing;
  onUpdate;
  advance(e) {
    if (!this.isRunning) {
      return;
    }
    let t = false;
    if (this.duration && this.easing) {
      this.currentTime += e;
      let n = Bs(0, this.currentTime / this.duration, 1);
      t = n >= 1;
      let r = t ? 1 : this.easing(n);
      this.value = this.from + (this.to - this.from) * r;
    } else if (this.lerp) {
      this.value = Hs(this.value, this.to, this.lerp * 60, e);
      if (Math.round(this.value) === Math.round(this.to)) {
        this.value = this.to;
        t = true;
      }
    } else {
      this.value = this.to;
      t = true;
    }
    if (t) {
      this.stop();
    }
    this.onUpdate?.(this.value, t);
  }
  stop() {
    this.isRunning = false;
  }
  fromTo(e, t, {
    lerp: n,
    duration: r,
    easing: i,
    onStart: a,
    onUpdate: o
  }) {
    this.from = this.value = e;
    this.to = t;
    this.lerp = n;
    this.duration = r;
    this.easing = i;
    this.currentTime = 0;
    this.isRunning = true;
    a?.();
    this.onUpdate = o;
  }
};
function Gs(e, t) {
  let n;
  return function (...r) {
    clearTimeout(n);
    n = setTimeout(() => {
      n = undefined;
      e.apply(this, r);
    }, t);
  };
}
var Ks = class {
  width = 0;
  height = 0;
  scrollHeight = 0;
  scrollWidth = 0;
  debouncedResize;
  wrapperResizeObserver;
  contentResizeObserver;
  constructor(e, t, {
    autoResize: n = true,
    debounce: r = 250
  } = {}) {
    this.wrapper = e;
    this.content = t;
    if (n) {
      this.debouncedResize = Gs(this.resize, r);
      if (this.wrapper instanceof Window) {
        window.addEventListener(`resize`, this.debouncedResize);
      } else {
        this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize);
        this.wrapperResizeObserver.observe(this.wrapper);
      }
      this.contentResizeObserver = new ResizeObserver(this.debouncedResize);
      this.contentResizeObserver.observe(this.content);
    }
    this.resize();
  }
  destroy() {
    this.wrapperResizeObserver?.disconnect();
    this.contentResizeObserver?.disconnect();
    if (this.wrapper === window && this.debouncedResize) {
      window.removeEventListener(`resize`, this.debouncedResize);
    }
  }
  resize = () => {
    this.onWrapperResize();
    this.onContentResize();
  };
  onWrapperResize = () => {
    if (this.wrapper instanceof Window) {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
    } else {
      this.width = this.wrapper.clientWidth;
      this.height = this.wrapper.clientHeight;
    }
  };
  onContentResize = () => {
    if (this.wrapper instanceof Window) {
      this.scrollHeight = this.content.scrollHeight;
      this.scrollWidth = this.content.scrollWidth;
    } else {
      this.scrollHeight = this.wrapper.scrollHeight;
      this.scrollWidth = this.wrapper.scrollWidth;
    }
  };
  get limit() {
    return {
      x: this.scrollWidth - this.width,
      y: this.scrollHeight - this.height
    };
  }
};
var qs = class {
  events = {};
  emit(e, ...t) {
    let n = this.events[e] || [];
    for (let e = 0, r = n.length; e < r; e++) {
      n[e]?.(...t);
    }
  }
  on(e, t) {
    if (this.events[e]) {
      this.events[e].push(t);
    } else {
      this.events[e] = [t];
    }
    return () => {
      this.events[e] = this.events[e]?.filter(e => t !== e);
    };
  }
  off(e, t) {
    this.events[e] = this.events[e]?.filter(e => t !== e);
  }
  destroy() {
    this.events = {};
  }
};
var Js = 100 / 6;
var Ys = {
  passive: false
};
function Xs(e, t) {
  if (e === 1) {
    return Js;
  } else if (e === 2) {
    return t;
  } else {
    return 1;
  }
}
var Zs = class {
  touchStart = {
    x: 0,
    y: 0
  };
  lastDelta = {
    x: 0,
    y: 0
  };
  window = {
    width: 0,
    height: 0
  };
  emitter = new qs();
  constructor(e, t = {
    wheelMultiplier: 1,
    touchMultiplier: 1
  }) {
    this.element = e;
    this.options = t;
    window.addEventListener(`resize`, this.onWindowResize);
    this.onWindowResize();
    this.element.addEventListener(`wheel`, this.onWheel, Ys);
    this.element.addEventListener(`touchstart`, this.onTouchStart, Ys);
    this.element.addEventListener(`touchmove`, this.onTouchMove, Ys);
    this.element.addEventListener(`touchend`, this.onTouchEnd, Ys);
  }
  on(e, t) {
    return this.emitter.on(e, t);
  }
  destroy() {
    this.emitter.destroy();
    window.removeEventListener(`resize`, this.onWindowResize);
    this.element.removeEventListener(`wheel`, this.onWheel, Ys);
    this.element.removeEventListener(`touchstart`, this.onTouchStart, Ys);
    this.element.removeEventListener(`touchmove`, this.onTouchMove, Ys);
    this.element.removeEventListener(`touchend`, this.onTouchEnd, Ys);
  }
  onTouchStart = e => {
    let {
      clientX: t,
      clientY: n
    } = e.targetTouches ? e.targetTouches[0] : e;
    this.touchStart.x = t;
    this.touchStart.y = n;
    this.lastDelta = {
      x: 0,
      y: 0
    };
    this.emitter.emit(`scroll`, {
      deltaX: 0,
      deltaY: 0,
      event: e
    });
  };
  onTouchMove = e => {
    let {
      clientX: t,
      clientY: n
    } = e.targetTouches ? e.targetTouches[0] : e;
    let r = -(t - this.touchStart.x) * this.options.touchMultiplier;
    let i = -(n - this.touchStart.y) * this.options.touchMultiplier;
    this.touchStart.x = t;
    this.touchStart.y = n;
    this.lastDelta = {
      x: r,
      y: i
    };
    this.emitter.emit(`scroll`, {
      deltaX: r,
      deltaY: i,
      event: e
    });
  };
  onTouchEnd = e => {
    this.emitter.emit(`scroll`, {
      deltaX: this.lastDelta.x,
      deltaY: this.lastDelta.y,
      event: e
    });
  };
  onWheel = e => {
    let {
      deltaX: t,
      deltaY: n,
      deltaMode: r
    } = e;
    let i = Xs(r, this.window.width);
    let a = Xs(r, this.window.height);
    t *= i;
    n *= a;
    t *= this.options.wheelMultiplier;
    n *= this.options.wheelMultiplier;
    this.emitter.emit(`scroll`, {
      deltaX: t,
      deltaY: n,
      event: e
    });
  };
  onWindowResize = () => {
    this.window = {
      width: window.innerWidth,
      height: window.innerHeight
    };
  };
};
var Qs = e => Math.min(1, 1.001 - 2 ** (e * -10));
var $s = class {
  _isScrolling = false;
  _isStopped = false;
  _isLocked = false;
  _preventNextNativeScrollEvent = false;
  _resetVelocityTimeout = null;
  _rafId = null;
  isTouching;
  time = 0;
  userData = {};
  lastVelocity = 0;
  velocity = 0;
  direction = 0;
  options;
  targetScroll;
  animatedScroll;
  animate = new Ws();
  emitter = new qs();
  dimensions;
  virtualScroll;
  constructor({
    wrapper: e = window,
    content: t = document.documentElement,
    eventsTarget: n = e,
    smoothWheel: r = true,
    syncTouch: i = false,
    syncTouchLerp: a = 0.075,
    touchInertiaExponent: o = 1.7,
    duration: s,
    easing: c,
    lerp: l = 0.1,
    infinite: u = false,
    orientation: d = `vertical`,
    gestureOrientation: f = d === `horizontal` ? `both` : `vertical`,
    touchMultiplier: p = 1,
    wheelMultiplier: m = 1,
    autoResize: h = true,
    prevent: g,
    virtualScroll: _,
    overscroll: v = true,
    autoRaf: y = false,
    anchors: b = false,
    autoToggle: x = false,
    allowNestedScroll: S = false,
    __experimental__naiveDimensions: C = false,
    naiveDimensions: w = C,
    stopInertiaOnNavigate: T = false
  } = {}) {
    window.lenisVersion = zs;
    window.lenis ||= {};
    window.lenis.version = zs;
    if (d === `horizontal`) {
      window.lenis.horizontal = true;
    }
    if (i === true) {
      window.lenis.touch = true;
    }
    if (!e || e === document.documentElement) {
      e = window;
    }
    if (typeof s == `number` && typeof c != `function`) {
      c = Qs;
    } else if (typeof c == `function` && typeof s != `number`) {
      s = 1;
    }
    this.options = {
      wrapper: e,
      content: t,
      eventsTarget: n,
      smoothWheel: r,
      syncTouch: i,
      syncTouchLerp: a,
      touchInertiaExponent: o,
      duration: s,
      easing: c,
      lerp: l,
      infinite: u,
      gestureOrientation: f,
      orientation: d,
      touchMultiplier: p,
      wheelMultiplier: m,
      autoResize: h,
      prevent: g,
      virtualScroll: _,
      overscroll: v,
      autoRaf: y,
      anchors: b,
      autoToggle: x,
      allowNestedScroll: S,
      naiveDimensions: w,
      stopInertiaOnNavigate: T
    };
    this.dimensions = new Ks(e, t, {
      autoResize: h
    });
    this.updateClassName();
    this.targetScroll = this.animatedScroll = this.actualScroll;
    this.options.wrapper.addEventListener(`scroll`, this.onNativeScroll);
    this.options.wrapper.addEventListener(`scrollend`, this.onScrollEnd, {
      capture: true
    });
    if (this.options.anchors || this.options.stopInertiaOnNavigate) {
      this.options.wrapper.addEventListener(`click`, this.onClick);
    }
    this.options.wrapper.addEventListener(`pointerdown`, this.onPointerDown);
    this.virtualScroll = new Zs(n, {
      touchMultiplier: p,
      wheelMultiplier: m
    });
    this.virtualScroll.on(`scroll`, this.onVirtualScroll);
    if (this.options.autoToggle) {
      this.checkOverflow();
      this.rootElement.addEventListener(`transitionend`, this.onTransitionEnd);
    }
    if (this.options.autoRaf) {
      this._rafId = requestAnimationFrame(this.raf);
    }
  }
  destroy() {
    this.emitter.destroy();
    this.options.wrapper.removeEventListener(`scroll`, this.onNativeScroll);
    this.options.wrapper.removeEventListener(`scrollend`, this.onScrollEnd, {
      capture: true
    });
    this.options.wrapper.removeEventListener(`pointerdown`, this.onPointerDown);
    if (this.options.anchors || this.options.stopInertiaOnNavigate) {
      this.options.wrapper.removeEventListener(`click`, this.onClick);
    }
    this.virtualScroll.destroy();
    this.dimensions.destroy();
    this.cleanUpClassName();
    if (this._rafId) {
      cancelAnimationFrame(this._rafId);
    }
  }
  on(e, t) {
    return this.emitter.on(e, t);
  }
  off(e, t) {
    return this.emitter.off(e, t);
  }
  onScrollEnd = e => {
    if (!(e instanceof CustomEvent)) {
      if (this.isScrolling === `smooth` || this.isScrolling === false) {
        e.stopPropagation();
      }
    }
  };
  dispatchScrollendEvent = () => {
    this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`, {
      bubbles: this.options.wrapper === window,
      detail: {
        lenisScrollEnd: true
      }
    }));
  };
  get overflow() {
    let e = this.isHorizontal ? `overflow-x` : `overflow-y`;
    return getComputedStyle(this.rootElement)[e];
  }
  checkOverflow() {
    if ([`hidden`, `clip`].includes(this.overflow)) {
      this.internalStop();
    } else {
      this.internalStart();
    }
  }
  onTransitionEnd = e => {
    if (e.propertyName?.includes(`overflow`) && e.target === this.rootElement) {
      this.checkOverflow();
    }
  };
  setScroll(e) {
    if (this.isHorizontal) {
      this.options.wrapper.scrollTo({
        left: e,
        behavior: `instant`
      });
    } else {
      this.options.wrapper.scrollTo({
        top: e,
        behavior: `instant`
      });
    }
  }
  onClick = e => {
    let t = e.composedPath().filter(e => e instanceof HTMLAnchorElement && e.href).map(e => new URL(e.href));
    let n = new URL(window.location.href);
    if (this.options.anchors) {
      let e = t.find(e => n.host === e.host && n.pathname === e.pathname && e.hash);
      if (e) {
        let t = typeof this.options.anchors == `object` && this.options.anchors ? this.options.anchors : undefined;
        let n = `#${e.hash.split(`#`)[1]}`;
        this.scrollTo(n, t);
        return;
      }
    }
    if (this.options.stopInertiaOnNavigate && t.some(e => n.host === e.host && n.pathname !== e.pathname)) {
      this.reset();
      return;
    }
  };
  onPointerDown = e => {
    if (e.button === 1) {
      this.reset();
    }
  };
  onVirtualScroll = e => {
    if (typeof this.options.virtualScroll == `function` && this.options.virtualScroll(e) === false) {
      return;
    }
    let {
      deltaX: t,
      deltaY: n,
      event: r
    } = e;
    this.emitter.emit(`virtual-scroll`, {
      deltaX: t,
      deltaY: n,
      event: r
    });
    if (r.ctrlKey || r.lenisStopPropagation) {
      return;
    }
    let i = r.type.includes(`touch`);
    let a = r.type.includes(`wheel`);
    this.isTouching = r.type === `touchstart` || r.type === `touchmove`;
    let o = t === 0 && n === 0;
    if (this.options.syncTouch && i && r.type === `touchstart` && o && !this.isStopped && !this.isLocked) {
      this.reset();
      return;
    }
    let s = this.options.gestureOrientation === `vertical` && n === 0 || this.options.gestureOrientation === `horizontal` && t === 0;
    if (o || s) {
      return;
    }
    let c = r.composedPath();
    c = c.slice(0, c.indexOf(this.rootElement));
    let l = this.options.prevent;
    let u = Math.abs(t) >= Math.abs(n) ? `horizontal` : `vertical`;
    if (c.find(e => e instanceof HTMLElement && (typeof l == `function` && l?.(e) || e.hasAttribute?.(`data-lenis-prevent`) || u === `vertical` && e.hasAttribute?.(`data-lenis-prevent-vertical`) || u === `horizontal` && e.hasAttribute?.(`data-lenis-prevent-horizontal`) || i && e.hasAttribute?.(`data-lenis-prevent-touch`) || a && e.hasAttribute?.(`data-lenis-prevent-wheel`) || this.options.allowNestedScroll && this.hasNestedScroll(e, {
      deltaX: t,
      deltaY: n
    })))) {
      return;
    }
    if (this.isStopped || this.isLocked) {
      if (r.cancelable) {
        r.preventDefault();
      }
      return;
    }
    if ((!this.options.syncTouch || !i) && (!this.options.smoothWheel || !a)) {
      this.isScrolling = `native`;
      this.animate.stop();
      r.lenisStopPropagation = true;
      return;
    }
    let d = n;
    if (this.options.gestureOrientation === `both`) {
      d = Math.abs(n) > Math.abs(t) ? n : t;
    } else if (this.options.gestureOrientation === `horizontal`) {
      d = t;
    }
    if (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && this.limit > 0 && (this.animatedScroll > 0 && this.animatedScroll < this.limit || this.animatedScroll === 0 && n > 0 || this.animatedScroll === this.limit && n < 0)) {
      r.lenisStopPropagation = true;
    }
    if (r.cancelable) {
      r.preventDefault();
    }
    let f = i && this.options.syncTouch;
    let p = i && r.type === `touchend`;
    if (p) {
      d = Math.sign(d) * Math.abs(this.velocity) ** this.options.touchInertiaExponent;
    }
    this.scrollTo(this.targetScroll + d, {
      programmatic: false,
      ...(f ? {
        lerp: p ? this.options.syncTouchLerp : 1
      } : {
        lerp: this.options.lerp,
        duration: this.options.duration,
        easing: this.options.easing
      })
    });
  };
  resize() {
    this.dimensions.resize();
    this.animatedScroll = this.targetScroll = this.actualScroll;
    this.emit();
  }
  emit() {
    this.emitter.emit(`scroll`, this);
  }
  onNativeScroll = () => {
    if (this._resetVelocityTimeout !== null) {
      clearTimeout(this._resetVelocityTimeout);
      this._resetVelocityTimeout = null;
    }
    if (this._preventNextNativeScrollEvent) {
      this._preventNextNativeScrollEvent = false;
      return;
    }
    if (this.isScrolling === false || this.isScrolling === `native`) {
      let e = this.animatedScroll;
      this.animatedScroll = this.targetScroll = this.actualScroll;
      this.lastVelocity = this.velocity;
      this.velocity = this.animatedScroll - e;
      this.direction = Math.sign(this.animatedScroll - e);
      if (!this.isStopped) {
        this.isScrolling = `native`;
      }
      this.emit();
      if (this.velocity !== 0) {
        this._resetVelocityTimeout = setTimeout(() => {
          this.lastVelocity = this.velocity;
          this.velocity = 0;
          this.isScrolling = false;
          this.emit();
        }, 400);
      }
    }
  };
  reset() {
    this.isLocked = false;
    this.isScrolling = false;
    this.animatedScroll = this.targetScroll = this.actualScroll;
    this.lastVelocity = this.velocity = 0;
    this.animate.stop();
  }
  start() {
    if (this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.removeProperty(`overflow`);
        return;
      }
      this.internalStart();
    }
  }
  internalStart() {
    if (this.isStopped) {
      this.reset();
      this.isStopped = false;
      this.emit();
    }
  }
  stop() {
    if (!this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.setProperty(`overflow`, `clip`);
        return;
      }
      this.internalStop();
    }
  }
  internalStop() {
    if (!this.isStopped) {
      this.reset();
      this.isStopped = true;
      this.emit();
    }
  }
  raf = e => {
    let t = e - (this.time || e);
    this.time = e;
    this.animate.advance(t * 0.001);
    if (this.options.autoRaf) {
      this._rafId = requestAnimationFrame(this.raf);
    }
  };
  scrollTo(e, {
    offset: t = 0,
    immediate: n = false,
    lock: r = false,
    programmatic: i = true,
    lerp: a = i ? this.options.lerp : undefined,
    duration: o = i ? this.options.duration : undefined,
    easing: s = i ? this.options.easing : undefined,
    onStart: c,
    onComplete: l,
    force: u = false,
    userData: d
  } = {}) {
    if ((this.isStopped || this.isLocked) && !u) {
      return;
    }
    let f = e;
    let p = t;
    if (typeof f == `string` && [`top`, `left`, `start`, `#`].includes(f)) {
      f = 0;
    } else if (typeof f == `string` && [`bottom`, `right`, `end`].includes(f)) {
      f = this.limit;
    } else {
      let e = null;
      if (typeof f == `string`) {
        e = document.querySelector(f);
        if (!e) {
          if (f === `#top`) {
            f = 0;
          } else {
            console.warn(`Lenis: Target not found`, f);
          }
        }
      } else if (f instanceof HTMLElement && f?.nodeType) {
        e = f;
      }
      if (e) {
        if (this.options.wrapper !== window) {
          let e = this.rootElement.getBoundingClientRect();
          p -= this.isHorizontal ? e.left : e.top;
        }
        let t = e.getBoundingClientRect();
        let n = getComputedStyle(e);
        let r = this.isHorizontal ? Number.parseFloat(n.scrollMarginLeft) : Number.parseFloat(n.scrollMarginTop);
        let i = getComputedStyle(this.rootElement);
        let a = this.isHorizontal ? Number.parseFloat(i.scrollPaddingLeft) : Number.parseFloat(i.scrollPaddingTop);
        f = (this.isHorizontal ? t.left : t.top) + this.animatedScroll - (Number.isNaN(r) ? 0 : r) - (Number.isNaN(a) ? 0 : a);
      }
    }
    if (typeof f == `number`) {
      f += p;
      if (this.options.infinite) {
        if (i) {
          this.targetScroll = this.animatedScroll = this.scroll;
          let e = f - this.animatedScroll;
          if (e > this.limit / 2) {
            f -= this.limit;
          } else if (e < -this.limit / 2) {
            f += this.limit;
          }
        }
      } else {
        f = Bs(0, f, this.limit);
      }
      if (f === this.targetScroll) {
        c?.(this);
        l?.(this);
        return;
      }
      this.userData = d ?? {};
      if (n) {
        this.animatedScroll = this.targetScroll = f;
        this.setScroll(this.scroll);
        this.reset();
        this.preventNextNativeScrollEvent();
        this.emit();
        l?.(this);
        this.userData = {};
        requestAnimationFrame(() => {
          this.dispatchScrollendEvent();
        });
        return;
      }
      if (!i) {
        this.targetScroll = f;
      }
      if (typeof o == `number` && typeof s != `function`) {
        s = Qs;
      } else if (typeof s == `function` && typeof o != `number`) {
        o = 1;
      }
      this.animate.fromTo(this.animatedScroll, f, {
        duration: o,
        easing: s,
        lerp: a,
        onStart: () => {
          if (r) {
            this.isLocked = true;
          }
          this.isScrolling = `smooth`;
          c?.(this);
        },
        onUpdate: (e, t) => {
          this.isScrolling = `smooth`;
          this.lastVelocity = this.velocity;
          this.velocity = e - this.animatedScroll;
          this.direction = Math.sign(this.velocity);
          this.animatedScroll = e;
          this.setScroll(this.scroll);
          if (i) {
            this.targetScroll = e;
          }
          if (!t) {
            this.emit();
          }
          if (t) {
            this.reset();
            this.emit();
            l?.(this);
            this.userData = {};
            requestAnimationFrame(() => {
              this.dispatchScrollendEvent();
            });
            this.preventNextNativeScrollEvent();
          }
        }
      });
    }
  }
  preventNextNativeScrollEvent() {
    this._preventNextNativeScrollEvent = true;
    requestAnimationFrame(() => {
      this._preventNextNativeScrollEvent = false;
    });
  }
  hasNestedScroll(e, {
    deltaX: t,
    deltaY: n
  }) {
    let r = Date.now();
    e._lenis ||= {};
    let i = e._lenis;
    let a;
    let o;
    let s;
    let c;
    let l;
    let u;
    let d;
    let f;
    let p;
    let m;
    if (r - (i.time ?? 0) > 2000) {
      i.time = Date.now();
      let t = window.getComputedStyle(e);
      i.computedStyle = t;
      a = [`auto`, `overlay`, `scroll`].includes(t.overflowX);
      o = [`auto`, `overlay`, `scroll`].includes(t.overflowY);
      l = [`auto`].includes(t.overscrollBehaviorX);
      u = [`auto`].includes(t.overscrollBehaviorY);
      i.hasOverflowX = a;
      i.hasOverflowY = o;
      if (!a && !o) {
        return false;
      }
      d = e.scrollWidth;
      f = e.scrollHeight;
      p = e.clientWidth;
      m = e.clientHeight;
      s = d > p;
      c = f > m;
      i.isScrollableX = s;
      i.isScrollableY = c;
      i.scrollWidth = d;
      i.scrollHeight = f;
      i.clientWidth = p;
      i.clientHeight = m;
      i.hasOverscrollBehaviorX = l;
      i.hasOverscrollBehaviorY = u;
    } else {
      s = i.isScrollableX;
      c = i.isScrollableY;
      a = i.hasOverflowX;
      o = i.hasOverflowY;
      d = i.scrollWidth;
      f = i.scrollHeight;
      p = i.clientWidth;
      m = i.clientHeight;
      l = i.hasOverscrollBehaviorX;
      u = i.hasOverscrollBehaviorY;
    }
    if ((!a || !s) && (!o || !c)) {
      return false;
    }
    let h = Math.abs(t) >= Math.abs(n) ? `horizontal` : `vertical`;
    let g;
    let _;
    let v;
    let y;
    let b;
    let x;
    if (h === `horizontal`) {
      g = Math.round(e.scrollLeft);
      _ = d - p;
      v = t;
      y = a;
      b = s;
      x = l;
    } else if (h === `vertical`) {
      g = Math.round(e.scrollTop);
      _ = f - m;
      v = n;
      y = o;
      b = c;
      x = u;
    } else {
      return false;
    }
    if (!x && (g >= _ || g <= 0)) {
      return true;
    } else {
      return (v > 0 ? g < _ : g > 0) && y && b;
    }
  }
  get rootElement() {
    if (this.options.wrapper === window) {
      return document.documentElement;
    } else {
      return this.options.wrapper;
    }
  }
  get limit() {
    if (this.options.naiveDimensions) {
      if (this.isHorizontal) {
        return this.rootElement.scrollWidth - this.rootElement.clientWidth;
      } else {
        return this.rootElement.scrollHeight - this.rootElement.clientHeight;
      }
    } else {
      return this.dimensions.limit[this.isHorizontal ? `x` : `y`];
    }
  }
  get isHorizontal() {
    return this.options.orientation === `horizontal`;
  }
  get actualScroll() {
    let e = this.options.wrapper;
    if (this.isHorizontal) {
      return e.scrollX ?? e.scrollLeft;
    } else {
      return e.scrollY ?? e.scrollTop;
    }
  }
  get scroll() {
    if (this.options.infinite) {
      return Us(this.animatedScroll, this.limit);
    } else {
      return this.animatedScroll;
    }
  }
  get progress() {
    if (this.limit === 0) {
      return 1;
    } else {
      return this.scroll / this.limit;
    }
  }
  get isScrolling() {
    return this._isScrolling;
  }
  set isScrolling(e) {
    if (this._isScrolling !== e) {
      this._isScrolling = e;
      this.updateClassName();
    }
  }
  get isStopped() {
    return this._isStopped;
  }
  set isStopped(e) {
    if (this._isStopped !== e) {
      this._isStopped = e;
      this.updateClassName();
    }
  }
  get isLocked() {
    return this._isLocked;
  }
  set isLocked(e) {
    if (this._isLocked !== e) {
      this._isLocked = e;
      this.updateClassName();
    }
  }
  get isSmooth() {
    return this.isScrolling === `smooth`;
  }
  get className() {
    let e = `lenis`;
    if (this.options.autoToggle) {
      e += ` lenis-autoToggle`;
    }
    if (this.isStopped) {
      e += ` lenis-stopped`;
    }
    if (this.isLocked) {
      e += ` lenis-locked`;
    }
    if (this.isScrolling) {
      e += ` lenis-scrolling`;
    }
    if (this.isScrolling === `smooth`) {
      e += ` lenis-smooth`;
    }
    return e;
  }
  updateClassName() {
    this.cleanUpClassName();
    this.className.split(` `).forEach(e => {
      this.rootElement.classList.add(e);
    });
  }
  cleanUpClassName() {
    for (let e of Array.from(this.rootElement.classList)) {
      if (e === `lenis` || e.startsWith(`lenis-`)) {
        this.rootElement.classList.remove(e);
      }
    }
  }
};
K.registerPlugin(Q);
var ec = (e, t = document) => t.querySelector(e);
var $ = (e, t = document) => [...t.querySelectorAll(e)];
var tc = document.documentElement;
var nc = matchMedia(`(prefers-reduced-motion: reduce)`).matches;
var rc = matchMedia(`(hover: hover)`).matches;
var ic = new URLSearchParams(location.search).has(`record`);
var ac = 1;
if (ic) {
  history.scrollRestoration = `manual`;
  scrollTo(0, 0);
}
var oc = {
  top: 9,
  ticker: 8,
  arrivals: 8,
  categories: 7,
  loved: 6,
  immerse: 5,
  why: 4,
  reviews: 3,
  cta: 2,
  contact: 1
};
var sc = e => oc[e.closest(`section, footer, .ticker`)?.id] ?? oc[e.closest(`section`)?.className.match(/immerse|reviews|cta/)?.[0]] ?? 1;
$(`img[data-ph]`).forEach(e => {
  let t = () => {
    if (e.naturalWidth) {
      e.classList.add(`is-loaded`);
      e.parentElement.classList.add(`has-img`);
    }
  };
  if (e.complete) {
    t();
  } else {
    e.addEventListener(`load`, t, {
      once: true
    });
  }
});
$(`.hero__title .line`).forEach(e => {
  e.setAttribute(`aria-label`, e.textContent);
  e.innerHTML = [...e.textContent].map(e => `<span class="ch" aria-hidden="true">${e}</span>`).join(``);
});
$(`[data-lines] .line`).forEach(e => {
  e.innerHTML = `<span>${e.innerHTML}</span>`;
});
var cc = null;
if (!nc && !ic) {
  cc = new $s({
    lerp: 0.09,
    wheelMultiplier: 1
  });
  cc.on(`scroll`, Q.update);
  K.ticker.add(e => cc.raf(e * 1000));
  K.ticker.lagSmoothing(0);
  tc.classList.add(`lenis`);
}
function lc(e, t = false) {
  let n = typeof e == `string` ? ec(e) : e;
  if (n) {
    if (cc) {
      cc.scrollTo(n, {
        immediate: t,
        duration: 1.4
      });
    } else {
      n.scrollIntoView({
        block: `start`
      });
    }
  }
}
var uc = ec(`[data-nav]`);
var dc = ec(`.nav__burger`);
function fc(e) {
  uc.classList.toggle(`is-open`, e);
  dc.setAttribute(`aria-expanded`, String(e));
  dc.setAttribute(`aria-label`, e ? `Close menu` : `Open menu`);
}
dc.addEventListener(`click`, () => fc(!uc.classList.contains(`is-open`)));
document.addEventListener(`keydown`, e => {
  if (e.key === `Escape`) {
    fc(false);
  }
});
$(`a[href^="#"]`).forEach(e => e.addEventListener(`click`, t => {
  let n = e.getAttribute(`href`);
  if (!(n.length < 2) && !!ec(n)) {
    t.preventDefault();
    fc(false);
    lc(n);
    history.replaceState(null, ``, n === `#top` ? location.pathname : n);
  }
}));
var pc = false;
var mc = () => {
  if (pc) {
    pc = false;
    K.to(uc, {
      yPercent: 0,
      duration: 0.5,
      ease: `power3.out`,
      overwrite: true
    });
  }
};
Q.create({
  start: 0,
  end: `max`,
  onUpdate(e) {
    let t = e.scroll();
    uc.classList.toggle(`is-solid`, t > innerHeight * 0.6);
    if (nc) {
      return;
    }
    let n = e.direction === 1 && t > 240 && !uc.classList.contains(`is-open`);
    if (n !== pc) {
      if (!n) {
        return mc();
      }
      pc = true;
      K.to(uc, {
        yPercent: -110,
        duration: 0.45,
        ease: `power2.in`,
        overwrite: true
      });
    }
  }
});
$(`.nav__links a`).forEach(e => {
  let t = ec(e.getAttribute(`href`));
  if (t) {
    Q.create({
      trigger: t,
      start: `top 45%`,
      end: `bottom 45%`,
      refreshPriority: 0,
      onToggle: t => {
        if (t.isActive) {
          $(`.nav__links a`).forEach(t => t.classList.toggle(`is-here`, t === e));
        }
      }
    });
  }
});
var hc = $(`.hero__slot`);
var gc = $(`.rail__item`);
var _c = ec(`.hero__floor`);
var vc = ec(`.hero__tag`);
var yc = ec(`.hero__tag-name`);
var bc = ec(`.hero__tag-price`);
var xc = 0;
var Sc = null;
var Cc = null;
function wc(e) {
  if (e === xc) {
    return;
  }
  if (Sc) {
    Cc = e;
    return;
  }
  let t = hc[xc];
  let n = hc[e];
  let r = gc[e];
  gc.forEach((t, n) => {
    t.classList.toggle(`is-on`, n === e);
    t.setAttribute(`aria-selected`, String(n === e));
    t.tabIndex = n === e ? 0 : -1;
  });
  xc = e;
  if (nc) {
    t.classList.remove(`is-on`);
    n.classList.add(`is-on`);
    yc.textContent = r.dataset.name;
    bc.textContent = r.dataset.price;
    return;
  }
  let i = [yc, bc];
  Sc = K.timeline().to(t, {
    y: 40,
    scale: 0.8,
    rotation: -7,
    opacity: 0,
    duration: 0.45,
    ease: `power3.in`,
    transformOrigin: `50% 90%`
  }).to(_c, {
    scaleX: 0.45,
    opacity: 0.3,
    duration: 0.45,
    ease: `power2.in`
  }, 0).to(i, {
    yPercent: -110,
    opacity: 0,
    duration: 0.3,
    stagger: 0.05,
    ease: `power2.in`
  }, 0).add(() => {
    t.classList.remove(`is-on`);
    K.set(t, {
      clearProps: `transform,opacity`
    });
    n.classList.add(`is-on`);
    yc.textContent = r.dataset.name;
    bc.textContent = r.dataset.price;
  }).fromTo(n, {
    y: -90,
    scale: 0.78,
    rotation: 8,
    opacity: 0
  }, {
    y: 0,
    scale: 1,
    rotation: 0,
    opacity: 1,
    duration: 1.05,
    ease: `back.out(1.5)`,
    transformOrigin: `50% 90%`
  }).to(_c, {
    scaleX: 1,
    opacity: 1,
    duration: 0.9,
    ease: `elastic.out(1, 0.5)`
  }, `<0.25`).fromTo(i, {
    yPercent: 110,
    opacity: 0
  }, {
    yPercent: 0,
    opacity: 1,
    duration: 0.6,
    stagger: 0.06,
    ease: `power3.out`
  }, `<-0.1`).add(() => {
    Sc = null;
    if (Cc !== null) {
      let e = Cc;
      Cc = null;
      wc(e);
    }
  }, `<0.2`);
}
gc.forEach((e, t) => {
  e.tabIndex = t === 0 ? 0 : -1;
  e.addEventListener(`click`, () => wc(t));
  e.addEventListener(`keydown`, e => {
    let n = [`ArrowDown`, `ArrowRight`].includes(e.key) ? 1 : [`ArrowUp`, `ArrowLeft`].includes(e.key) ? -1 : 0;
    if (!n) {
      return;
    }
    e.preventDefault();
    let r = (t + n + gc.length) % gc.length;
    gc[r].focus();
    wc(r);
  });
});
if (rc && !nc) {
  let e = ec(`.hero`);
  let t = hc.map(e => {
    let t = ec(`img`, e);
    return {
      x: K.quickTo(t, `x`, {
        duration: 1,
        ease: `power3`
      }),
      y: K.quickTo(t, `y`, {
        duration: 1,
        ease: `power3`
      }),
      r: K.quickTo(t, `rotation`, {
        duration: 1.2,
        ease: `power3`
      })
    };
  });
  e.addEventListener(`pointermove`, n => {
    let r = e.getBoundingClientRect();
    let i = (n.clientX - r.left) / r.width - 0.5;
    let a = (n.clientY - r.top) / r.height - 0.5;
    let o = t[xc];
    o.x(i * -34);
    o.y(a * -18);
    o.r(i * -3);
  });
  e.addEventListener(`pointerleave`, () => {
    let e = t[xc];
    e.x(0);
    e.y(0);
    e.r(0);
  });
}
var Tc = ec(`[data-cart]`);
var Ec = ec(`[data-cart-n]`);
var Dc = 0;
function Oc() {
  Dc += 1;
  Ec.textContent = Dc;
  Tc.setAttribute(`aria-label`, `Cart, ${Dc} item${Dc > 1 ? `s` : ``}`);
  Tc.classList.add(`has-items`);
  if (!nc) {
    K.fromTo(Ec, {
      scale: 1.8
    }, {
      scale: 1,
      duration: 0.7,
      ease: `elastic.out(1, 0.4)`,
      clearProps: `transform`
    });
    K.fromTo(ec(`svg`, Tc), {
      rotation: -14
    }, {
      rotation: 0,
      duration: 0.8,
      ease: `elastic.out(1.2, 0.35)`,
      transformOrigin: `50% 20%`
    });
  }
}
$(`[data-add]`).forEach(e => e.addEventListener(`click`, () => {
  let t = ec(`.product__media`, e.closest(`.product`));
  e.textContent = `✓`;
  K.delayedCall(1.4, () => {
    e.textContent = `+`;
  });
  if (nc) {
    return Oc();
  }
  mc();
  let n = t.getBoundingClientRect();
  let r = t.cloneNode(true);
  r.classList.add(`fly`);
  r.removeAttribute(`data-label`);
  Object.assign(r.style, {
    width: `${n.width}px`,
    height: `${n.height}px`,
    margin: 0
  });
  document.body.append(r);
  K.set(r, {
    x: n.left,
    y: n.top
  });
  let i = Tc.getBoundingClientRect();
  let a = i.left + i.width / 2 - n.width / 2;
  let o = Math.max(i.top, 10) + i.height / 2 - n.height / 2;
  let s = 0.9;
  K.timeline({
    onComplete: () => {
      r.remove();
      Oc();
    }
  }).to(r, {
    x: a,
    duration: s,
    ease: `power1.inOut`
  }, 0).to(r, {
    y: o,
    duration: s,
    ease: `back.in(1.6)`
  }, 0).to(r, {
    scale: 0.1,
    rotation: 28,
    duration: s,
    ease: `power2.in`
  }, 0).to(r, {
    opacity: 0,
    duration: 0.15
  }, s - 0.12);
}));
var kc = ec(`.ticker__row`);
kc.append(...[...kc.children].map(e => e.cloneNode(true)));
kc.append(...[...kc.children].map(e => e.cloneNode(true)));
var Ac = 0;
var jc = 0;
var Mc = false;
var Nc = 1;
var Pc = () => {
  Ac = kc.scrollWidth / 2;
};
Pc();
if (!nc) {
  Q.create({
    trigger: `.ticker`,
    start: `top bottom`,
    end: `bottom top`,
    refreshPriority: oc.ticker,
    onToggle: e => {
      Mc = e.isActive;
    }
  });
  K.ticker.add((e, t) => {
    if (!Mc || !Ac) {
      return;
    }
    let n = cc ? cc.velocity : 0;
    if (Math.abs(n) > 0.5) {
      Nc = Math.sign(n);
    }
    jc = K.utils.wrap(-Ac, 0, jc - (0.04 + Math.min(Math.abs(n) * 0.02, 0.9)) * t * ac * Nc);
    K.set(kc, {
      x: jc
    });
  });
}
function Fc(e, t = 0) {
  let n = Number(e.dataset.count);
  if (nc) {
    e.textContent = n;
    return;
  }
  let r = {
    n: 0
  };
  K.to(r, {
    n,
    duration: 1.8,
    delay: t,
    ease: `power2.out`,
    onUpdate: () => {
      e.textContent = Math.round(r.n);
    }
  });
}
function Ic() {
  if (!!rc && !nc) {
    $(`[data-magnetic]`).forEach(e => {
      let t = K.quickTo(e, `x`, {
        duration: 0.7,
        ease: `elastic.out(1, 0.4)`
      });
      let n = K.quickTo(e, `y`, {
        duration: 0.7,
        ease: `elastic.out(1, 0.4)`
      });
      e.addEventListener(`pointermove`, r => {
        let i = e.getBoundingClientRect();
        t((r.clientX - i.left - i.width / 2) * 0.25);
        n((r.clientY - i.top - i.height / 2) * 0.4);
      });
      e.addEventListener(`pointerleave`, () => {
        t(0);
        n(0);
      });
    });
  }
}
if (nc) {
  $(`[data-count]`).forEach(e => Fc(e));
  window.addEventListener(`load`, () => {
    if (location.hash) {
      lc(location.hash, true);
    }
  });
} else {
  Lc();
}
function Lc() {
  let e = matchMedia(`(min-width: 821px)`).matches;
  let t = parseFloat(getComputedStyle(ec(`.hero__title`)).fontSize);
  let n = $(`.hero__title .ch`);
  let r = [`.hero__sub`, `.hero__copy .btn`, `.proof`];
  let i = ec(`.hero__fly`);
  let a = i.getBoundingClientRect();
  let o = innerWidth / 2 - (a.left + a.width / 2);
  let s = innerHeight / 2 - (a.top + a.height / 2);
  K.set(i, {
    x: o,
    y: s,
    scale: 0.05,
    rotation: -10,
    opacity: 0
  });
  if (e) {
    K.set(`.hero__panel`, {
      scaleX: 1 / 0.74
    });
  }
  K.set(n, {
    x: (e, n) => t * (0.9 + [...n.parentNode.children].indexOf(n) * 0.32),
    opacity: 0
  });
  K.set(r, {
    y: 26,
    opacity: 0
  });
  K.set(gc, {
    x: e ? 40 : 0,
    y: e ? 0 : 30,
    opacity: 0
  });
  K.set(_c, {
    scaleX: 0.3,
    opacity: 0
  });
  K.set(vc, {
    opacity: 0
  });
  K.set(uc, {
    y: -24,
    opacity: 0
  });
  cc?.stop();
  let c = K.timeline({
    defaults: {
      ease: `power3.out`
    },
    onComplete: () => {
      cc?.start();
      K.set([...r, uc], {
        clearProps: `y`
      });
      K.set(gc, {
        clearProps: `transform`
      });
      Ic();
    }
  }).to(i, {
    opacity: 1,
    duration: 0.4,
    ease: `power1.out`
  }, 0.15).to(i, {
    scale: 0.09,
    duration: 0.7,
    ease: `sine.inOut`
  }, 0.15).to(i, {
    x: 0,
    y: 0,
    scale: 1,
    rotation: 0,
    duration: 1.6,
    ease: `expo.inOut`
  }, 0.8).to(`.hero__panel`, {
    scaleX: 1,
    duration: 1.3,
    ease: `expo.inOut`
  }, 1.1).to(_c, {
    scaleX: 1,
    opacity: 1,
    duration: 1,
    ease: `power2.out`
  }, 1.9).to(n, {
    x: 0,
    opacity: 1,
    duration: 1.4,
    ease: `expo.out`,
    stagger: 0.035
  }, 1.45).to(uc, {
    y: 0,
    opacity: 1,
    duration: 0.8
  }, 2).to(r, {
    y: 0,
    opacity: 1,
    duration: 0.9,
    stagger: 0.09
  }, 2.1).add(() => Fc(ec(`.proof [data-count]`)), 2.3).to(gc, {
    x: 0,
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.07,
    ease: `back.out(1.6)`
  }, 2.1).to(vc, {
    opacity: 1,
    duration: 0.6
  }, 2.5);
  if (location.hash) {
    c.progress(1);
  }
  if (ic) {
    c.pause(0);
    window.NORDA = {
      start: () => c.play(),
      get speed() {
        return ac;
      },
      set speed(e) {
        ac = e;
        K.globalTimeline.timeScale(e);
      }
    };
  }
  let l = $(`.hero__title .line`);
  K.timeline({
    scrollTrigger: {
      trigger: `.hero`,
      start: `top top`,
      end: `bottom top`,
      scrub: true,
      refreshPriority: oc.top
    }
  }).to(l[0], {
    xPercent: -18,
    ease: `none`
  }, 0).to(l[1], {
    xPercent: 14,
    ease: `none`
  }, 0).to(`.hero__copy`, {
    y: -60,
    opacity: 0.15,
    ease: `none`
  }, 0).to(`.hero__stage`, {
    yPercent: -12,
    scale: 1.08,
    ease: `none`
  }, 0).to(`.rail`, {
    yPercent: -30,
    ease: `none`
  }, 0);
  $(`[data-lines]`).forEach(e => {
    K.from($(`.line > span`, e), {
      yPercent: 110,
      rotation: 2,
      duration: 1.1,
      stagger: 0.1,
      ease: `power4.out`,
      scrollTrigger: {
        trigger: e,
        start: `top 85%`,
        once: true,
        refreshPriority: sc(e)
      }
    });
  });
  $(`.head .btn`).forEach(e => K.from(e, {
    x: 30,
    opacity: 0,
    duration: 0.9,
    ease: `power3.out`,
    clearProps: `transform`,
    scrollTrigger: {
      trigger: e,
      start: `top 90%`,
      once: true,
      refreshPriority: sc(e)
    }
  }));
  let u = $(`.product`);
  K.set(u, {
    y: 80,
    opacity: 0
  });
  K.set($(`.product__media img`), {
    scale: 1.3,
    rotation: 6
  });
  Q.create({
    trigger: `.products`,
    start: `top 85%`,
    once: true,
    refreshPriority: oc.arrivals,
    onEnter: () => {
      K.to(u, {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        ease: `power3.out`,
        clearProps: `transform`
      });
      K.to($(`.product__media img`), {
        scale: 1,
        rotation: 0,
        duration: 1.4,
        stagger: 0.1,
        ease: `expo.out`,
        clearProps: `transform`,
        onComplete() {
          this.targets().forEach(e => e.closest(`.product`).classList.add(`is-in`));
        }
      });
    }
  });
  let d = $(`.cats__row li`);
  K.set(d, {
    y: 50,
    opacity: 0,
    scale: 0.9
  });
  Q.create({
    trigger: `.cats__row`,
    start: `top 88%`,
    once: true,
    refreshPriority: oc.categories,
    onEnter: () => K.to(d, {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.8,
      stagger: 0.05,
      ease: `back.out(1.7)`
    })
  });
  $(`.lcard`).forEach((e, t) => {
    let n = ec(`.lcard__mask`, e);
    let r = ec(`.lcard__media`, e);
    let i = [ec(`.lcard__badge`, e), ec(`.lcard__cap`, e)];
    K.set(n, {
      yPercent: 100
    });
    K.set(r, {
      yPercent: -80,
      scale: 1.3
    });
    K.set(i, {
      y: 20,
      opacity: 0
    });
    Q.create({
      trigger: `.loved`,
      start: `top 82%`,
      once: true,
      refreshPriority: oc.loved,
      onEnter: () => K.timeline({
        delay: t * 0.14
      }).to(n, {
        yPercent: 0,
        duration: 1.2,
        ease: `expo.out`
      }, 0).to(r, {
        yPercent: 0,
        scale: 1,
        duration: 1.6,
        ease: `expo.out`
      }, 0).to(i, {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: `power3.out`
      }, 0.55)
    });
  });
  let f = $(`.perk`);
  f.forEach(e => e.style.setProperty(`--draw`, 0));
  K.set($(`.perk > *`), {
    y: 24,
    opacity: 0
  });
  Q.create({
    trigger: `.perks`,
    start: `top 85%`,
    once: true,
    refreshPriority: oc.why,
    onEnter: () => f.forEach((e, t) => {
      K.to(e, {
        "--draw": 1,
        duration: 1.1,
        delay: t * 0.12,
        ease: `expo.inOut`
      });
      K.to($(`:scope > *`, e), {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.25 + t * 0.12,
        stagger: 0.06,
        ease: `power3.out`
      });
    })
  });
  let p = {
    trigger: `.why__media`,
    start: `top bottom`,
    end: `bottom top`,
    scrub: true,
    refreshPriority: oc.why
  };
  K.fromTo(`.why__big`, {
    y: 60
  }, {
    y: -60,
    ease: `none`,
    scrollTrigger: p
  });
  K.fromTo(`.why__small`, {
    y: 150,
    rotation: -3
  }, {
    y: -90,
    rotation: 2,
    ease: `none`,
    scrollTrigger: {
      ...p
    }
  });
  let m = $(`.quote`);
  K.set(m, {
    y: 100,
    opacity: 0,
    rotation: e => (e - 1) * 6,
    transformOrigin: `50% 100%`
  });
  K.set($(`.quote__mark`), {
    scale: 0,
    rotation: -30
  });
  Q.create({
    trigger: `.quotes`,
    start: `top 85%`,
    once: true,
    refreshPriority: oc.reviews,
    onEnter: () => {
      K.to(m, {
        y: 0,
        opacity: 1,
        rotation: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: `power4.out`,
        clearProps: `transform`
      });
      K.to($(`.quote__mark`), {
        scale: 1,
        rotation: 0,
        duration: 0.9,
        delay: 0.5,
        stagger: 0.12,
        ease: `back.out(2.4)`
      });
    }
  });
  K.fromTo(`.cta__bg`, {
    yPercent: -8
  }, {
    yPercent: 8,
    ease: `none`,
    scrollTrigger: {
      trigger: `.cta`,
      start: `top bottom`,
      end: `bottom top`,
      scrub: true,
      refreshPriority: oc.cta
    }
  });
  K.from(`.cta__card`, {
    y: 90,
    scale: 0.94,
    opacity: 0,
    duration: 1.2,
    ease: `expo.out`,
    scrollTrigger: {
      trigger: `.cta__card`,
      start: `top 88%`,
      once: true,
      refreshPriority: oc.cta
    }
  });
  K.from($(`.cta__card > p, .cta__card > .btn`), {
    y: 20,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    delay: 0.35,
    ease: `power3.out`,
    clearProps: `transform`,
    scrollTrigger: {
      trigger: `.cta__card`,
      start: `top 88%`,
      once: true,
      refreshPriority: oc.cta
    }
  });
  K.from($(`.footer__top > *`), {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.1,
    ease: `power3.out`,
    scrollTrigger: {
      trigger: `.footer__top`,
      start: `top 88%`,
      once: true,
      refreshPriority: oc.contact
    }
  });
  K.fromTo(`.footer__word span`, {
    yPercent: 100
  }, {
    yPercent: 0,
    ease: `none`,
    stagger: 0.1,
    scrollTrigger: {
      trigger: `.footer__word`,
      start: `top bottom`,
      end: `bottom bottom`,
      scrub: 0.6,
      refreshPriority: oc.contact
    }
  });
  let h = K.matchMedia();
  h.add(`(min-width: 821px)`, () => {
    tc.classList.add(`pin-h`);
    let e = ec(`.cats__row`);
    let t = K.fromTo(e, {
      x: () => innerWidth * 0.12
    }, {
      x: () => Math.min(0, ec(`.cats__viewport`).clientWidth - e.scrollWidth) - innerWidth * 0.04,
      ease: `none`,
      scrollTrigger: {
        trigger: `.cats`,
        start: `top bottom`,
        end: `bottom top`,
        scrub: 0.8,
        invalidateOnRefresh: true,
        refreshPriority: oc.categories
      }
    });
    let n = $(`.immerse__words span`);
    let r = K.timeline({
      scrollTrigger: {
        trigger: `.immerse`,
        start: `top top`,
        end: `+=170%`,
        pin: true,
        scrub: 0.7,
        refreshPriority: oc.immerse
      }
    }).fromTo(`.immerse__frame`, {
      scale: 0.52
    }, {
      scale: 1,
      ease: `power2.inOut`,
      duration: 1
    }, 0).fromTo(`.immerse__media`, {
      scale: 1.45
    }, {
      scale: 1,
      ease: `power2.inOut`,
      duration: 1
    }, 0).fromTo(n, {
      xPercent: e => Number(n[e].dataset.from) * 140,
      opacity: 0
    }, {
      xPercent: 0,
      opacity: 1,
      ease: `power3.out`,
      duration: 0.7,
      stagger: 0.12
    }, 0.6).to({}, {
      duration: 0.35
    });
    return () => {
      tc.classList.remove(`pin-h`);
      t.scrollTrigger?.kill();
      r.scrollTrigger?.kill();
      K.set([`.cats__row`, `.immerse__frame`, `.immerse__media`, ...n], {
        clearProps: `all`
      });
    };
  });
  h.add(`(max-width: 820px)`, () => {
    let e = $(`.immerse__words span`);
    let t = K.fromTo(`.immerse__frame`, {
      scale: 0.84
    }, {
      scale: 1,
      ease: `none`,
      scrollTrigger: {
        trigger: `.immerse`,
        start: `top bottom`,
        end: `center center`,
        scrub: true,
        refreshPriority: oc.immerse
      }
    });
    let n = K.from(e, {
      xPercent: t => Number(e[t].dataset.from) * 60,
      opacity: 0,
      duration: 1,
      stagger: 0.12,
      ease: `power3.out`,
      scrollTrigger: {
        trigger: `.immerse`,
        start: `top 55%`,
        once: true,
        refreshPriority: oc.immerse
      }
    });
    return () => {
      t.scrollTrigger?.kill();
      n.scrollTrigger?.kill();
      K.set([`.immerse__frame`, ...e], {
        clearProps: `all`
      });
    };
  });
  document.fonts?.ready.then(() => {
    Pc();
    Q.refresh();
  });
  let g = innerWidth;
  addEventListener(`resize`, () => {
    if (innerWidth !== g) {
      g = innerWidth;
      Pc();
    }
  });
  addEventListener(`load`, () => {
    Q.refresh();
    if (location.hash) {
      lc(location.hash, true);
    }
  });
}