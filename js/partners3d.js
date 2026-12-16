document.addEventListener("DOMContentLoaded", function () {
  const t = document.getElementById("partners"),
    e = Array.from(document.querySelectorAll(".partner-slot"));
  if (!t || 0 === e.length) return;
  const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    a = !r && window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    n = "img/Strawberrycase.webp",
    i = {
      walmart: {
        name: "Walmart",
        stores: 142,
        growth: 48,
        shelfImage: "img/wolmart1.webp",
        modalImage: "",
        cities: [
          ["Bentonville", "In Stock", 18, 30],
          ["Dallas", "In Stock", 39, 48],
          ["Chicago", "In Stock", 57, 28],
          ["Atlanta", "In Stock", 68, 61],
          ["Denver", "Restocking", 47, 42],
          ["Los Angeles", "In Stock", 22, 61],
          ["New York", "In Stock", 82, 35],
        ],
        supply: [38, 46, 44, 63, 72, 86],
      },
      "harris-teeter": {
        name: "Harris Teeter",
        stores: 64,
        growth: 35,
        shelfImage: "img/Harris Teeter1 1.webp",
        modalImage: "",
        cities: [
          ["Charlotte", "In Stock", 72, 59],
          ["Raleigh", "In Stock", 78, 47],
          ["Richmond", "In Stock", 78, 34],
          ["Washington, D.C.", "In Stock", 71, 28],
          ["Nashville", "Restocking", 56, 48],
          ["Atlanta", "In Stock", 63, 66],
        ],
        supply: [32, 39, 51, 49, 62, 74],
      },
      "whole-foods": {
        name: "Whole Foods Market",
        stores: 89,
        growth: 62,
        shelfImage: "img/Whole Foods Market1 1.webp",
        modalImage: "",
        cities: [
          ["Seattle", "In Stock", 20, 20],
          ["Portland", "In Stock", 18, 31],
          ["Austin", "In Stock", 47, 61],
          ["Chicago", "Restocking", 59, 34],
          ["Miami", "In Stock", 73, 79],
          ["Boston", "In Stock", 82, 25],
          ["New York", "In Stock", 78, 34],
        ],
        supply: [28, 43, 40, 61, 70, 91],
      },
      "agata-valentina": {
        name: "Agata & Valentina",
        stores: 12,
        growth: 29,
        shelfImage: "img/Agata & Valentina1 1.webp",
        modalImage: "",
        cities: [
          ["Upper East Side", "In Stock", 75, 28],
          ["Brooklyn", "In Stock", 68, 47],
          ["Midtown Manhattan", "In Stock", 78, 38],
          ["Queens", "Restocking", 84, 48],
          ["Hoboken", "In Stock", 65, 34],
          ["Jersey City", "In Stock", 62, 42],
        ],
        supply: [24, 33, 38, 45, 59, 68],
      },
    },
    s = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  function o(t) {
    return t && t.shelfImage ? t.shelfImage : n;
  }
  function l(t) {
    return String(t).replace(/[&<>"']/g, function (t) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[t];
    });
  }
  function c(t, e) {
    const r = t.supply.map(function (t, e) {
        return { x: 15 + 42 * e, y: 76 - (t / 100) * 62 };
      }),
      a = (function (t) {
        return t.reduce(function (e, r, a) {
          if (0 === a) return "M " + r.x + " " + r.y;
          const n = t[a - 1],
            i = t[a - 2] || n,
            s = t[a + 1] || r;
          return (
            e +
            " C " +
            (n.x + (r.x - i.x) / 6) +
            " " +
            (n.y + (r.y - i.y) / 6) +
            ", " +
            (r.x - (s.x - n.x) / 6) +
            " " +
            (r.y - (s.y - n.y) / 6) +
            ", " +
            r.x +
            " " +
            r.y
          );
        }, "");
      })(r),
      n = "partner-chart-fill-" + e;
    return [
      '<svg class="partner-chart-svg" viewBox="0 0 240 90" preserveAspectRatio="none" aria-hidden="true">',
      '<defs><linearGradient id="' + n + '" x1="0" x2="0" y1="0" y2="1">',
      '<stop offset="0%" stop-color="#f2aaa5" stop-opacity=".34"></stop>',
      '<stop offset="100%" stop-color="#f2aaa5" stop-opacity="0"></stop>',
      "</linearGradient></defs>",
      '<path class="partner-chart-gridline" d="M 12 20 H 228 M 12 40 H 228 M 12 60 H 228 M 12 80 H 228"></path>',
      '<path class="partner-chart-area" d="' +
        (a + " L 225 82 L 15 82 Z") +
        '" fill="url(#' +
        n +
        ')"></path>',
      '<path class="partner-chart-line" d="' + a + '"></path>',
      '<line class="partner-chart-crosshair" x1="15" y1="10" x2="15" y2="82"></line>',
      '<circle class="partner-chart-point" cx="15" cy="' +
        r[0].y +
        '" r="3.2"></circle>',
      "</svg>",
    ].join("");
  }
  function p(t) {
    return [
      '<div class="partner-map-canvas" aria-label="Store locations">',
      '<svg class="partner-map-svg" viewBox="0 0 240 140" preserveAspectRatio="none" aria-hidden="true">',
      '<path fill="#dcd7cf" d="M18 29 38 18 55 23 72 16 89 25 108 19 124 26 145 20 163 29 180 25 193 35 218 33 224 48 215 58 220 70 208 81 207 98 193 108 188 123 172 119 157 128 144 121 126 124 111 116 93 120 79 108 61 110 50 99 37 96 34 79 23 68 27 52 16 43Z"></path>',
      '<path fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2" d="M35 42 C70 57 90 40 122 54 S170 81 208 59 M45 91 C76 72 105 93 132 78 S173 57 196 89 M85 24 C99 48 80 66 101 109 M158 26 C144 51 171 78 151 119"></path>',
      '<path fill="none" stroke="rgba(154,146,138,.42)" stroke-width="1" stroke-dasharray="3 4" d="M27 72 C75 67 108 62 216 75 M67 26 C74 49 75 78 83 105 M127 26 C119 53 131 88 122 117"></path>',
      "</svg>",
      t.cities
        .map(function (t) {
          return [
            '<button class="partner-map-pin" type="button" style="left:' +
              t[2] +
              "%;top:" +
              t[3] +
              '%"',
            ' aria-label="' + l(t[0] + " — " + t[1]) + '"',
            ' data-city="' + l(t[0]) + '" data-stock="' + l(t[1]) + '">',
            '<span class="partner-map-pin-pulse" aria-hidden="true"></span>',
            '<span class="partner-map-pin-dot" aria-hidden="true"></span></button>',
          ].join("");
        })
        .join(""),
      '<span class="partner-map-tooltip" role="status" aria-live="polite"></span>',
      "</div>",
    ].join("");
  }
  const d = (function () {
      const t = document.createElement("div");
      return (
        (t.className = "partner-lightbox"),
        t.setAttribute("aria-hidden", "true"),
        (t.innerHTML = [
          '<div class="partner-lightbox-backdrop" data-lightbox-close></div>',
          '<div class="partner-lightbox-dialog" role="dialog" aria-modal="true" aria-labelledby="partnerLightboxTitle" aria-describedby="partnerLightboxDesc" tabindex="-1">',
          '<button class="partner-lightbox-close" type="button" aria-label="Close shelf photo" data-lightbox-close>',
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>',
          "</button>",
          '<div class="partner-lightbox-media"><img class="partner-lightbox-image" src="' +
            l(n) +
            '" alt="">',
          '<div class="partner-lightbox-media-overlay"></div><span class="partner-lightbox-live-badge">IN-STORE PREVIEW</span></div>',
          '<div class="partner-lightbox-body">',
          '<div class="partner-lightbox-meta"><div><span class="partner-lightbox-kicker">Retail partner showcase</span>',
          '<h3 class="partner-lightbox-title" id="partnerLightboxTitle"></h3></div>',
          '<div class="partner-lightbox-stats"><span class="partner-lightbox-pill partner-lightbox-pill--stores"></span>',
          '<span class="partner-lightbox-pill partner-lightbox-pill--growth"></span></div></div>',
          '<p class="partner-lightbox-desc" id="partnerLightboxDesc">Strawberry beverage shelf placement preview.</p>',
          '<div class="partner-lightbox-footer"><span>Retail placement · Strawberry collection</span>',
          '<span class="partner-lightbox-esc-hint">Press <kbd>ESC</kbd> to close</span></div>',
          "</div></div>",
        ].join("")),
        document.body.appendChild(t),
        t
      );
    })(),
    u = d.querySelector(".partner-lightbox-dialog"),
    h = d.querySelector(".partner-lightbox-image"),
    g = d.querySelector(".partner-lightbox-title"),
    f = d.querySelector(".partner-lightbox-pill--stores"),
    b = d.querySelector(".partner-lightbox-pill--growth");
  let y = null;
  function m(t, e) {
    (t.setAttribute("aria-hidden", String(!e)), "inert" in t && (t.inert = !e));
    const r = Array.from(
      t.querySelectorAll("[tabindex], button, a, input, select, textarea"),
    );
    (t.matches("[tabindex], button, a, input, select, textarea") &&
      r.unshift(t),
      r.forEach(function (t) {
        if (e) {
          if (t.hasAttribute("data-partner-tabindex")) {
            const e = t.dataset.partnerTabindex;
            ("none" === e
              ? t.removeAttribute("tabindex")
              : t.setAttribute("tabindex", e),
              delete t.dataset.partnerTabindex);
          }
        } else
          (t.hasAttribute("data-partner-tabindex") ||
            (t.dataset.partnerTabindex =
              null === t.getAttribute("tabindex")
                ? "none"
                : t.getAttribute("tabindex")),
            t.setAttribute("tabindex", "-1"));
      }));
  }
  function v(t) {
    const e = t.querySelector(".partner-card-tilt"),
      r = t.querySelector(".partner-glare");
    (e &&
      (e.style.setProperty("--tilt-rx", "0deg"),
      e.style.setProperty("--tilt-ry", "0deg")),
      r &&
        (r.style.setProperty("--glare-x", "50%"),
        r.style.setProperty("--glare-y", "50%")));
  }
  function x(t, e, a) {
    const n = t.querySelector(".partner-face--front"),
      i = t.querySelector(".partner-face--back"),
      s = t.querySelector(".partner-card-flipper");
    if (n && i && s)
      if (
        (t.classList.toggle("is-flipped", e),
        n.setAttribute("aria-pressed", String(e)),
        m(n, !e),
        m(i, e),
        e)
      ) {
        if (
          (v(t),
          (function (t) {
            const e = t.querySelector(".partner-chart-line"),
              a = t.querySelector(".partner-chart-wrap");
            if (!e || !a) return;
            if (r || "function" != typeof e.getTotalLength)
              return (
                (e.style.strokeDasharray = ""),
                void (e.style.strokeDashoffset = "0")
              );
            const n = e.getTotalLength();
            ((e.style.transition = "none"),
              (e.style.strokeDasharray = String(n)),
              (e.style.strokeDashoffset = String(n)),
              requestAnimationFrame(function () {
                ((e.style.transition =
                  "stroke-dashoffset 1.15s cubic-bezier(.22, 1, .36, 1) .18s"),
                  (e.style.strokeDashoffset = "0"));
              }),
              a.classList.remove("is-hovering"));
          })(t),
          a)
        ) {
          const t = i.querySelector(".partner-back-close");
          t && t.focus();
        }
      } else a && n.focus();
  }
  function S(t) {
    d.classList.contains("is-open") &&
      (d.classList.remove("is-open"),
      d.setAttribute("aria-hidden", "true"),
      (document.body.style.overflow = ""),
      t && y && y.isConnected && y.focus(),
      (y = null));
  }
  function k(t, e) {
    ((y = e),
      (h.src = (function (t) {
        return t && t.modalImage ? t.modalImage : o(t);
      })(t)),
      (h.alt = "Strawberry beverage shelf placement at " + t.name),
      (g.textContent = t.name),
      (f.textContent = t.stores + " stores"),
      (b.textContent = "+" + t.growth + "% growth"),
      d.classList.add("is-open"),
      d.setAttribute("aria-hidden", "false"),
      (document.body.style.overflow = "hidden"),
      d.querySelector(".partner-lightbox-close").focus());
  }
  function w() {
    const e = t.getBoundingClientRect(),
      r = document.getElementById("partnersParallaxBg");
    if (!r) return;
    const a =
      -36 *
      ((window.innerHeight - e.top) / (window.innerHeight + e.height) - 0.5);
    r.style.transform = "translate3d(0, " + a.toFixed(1) + "px, 0) scale(1.08)";
  }
  if (
    (e.forEach(function (t, e) {
      const r = i[t.dataset.partnerId],
        n = t.querySelector(".partner-face--front"),
        d = t.querySelector(".partner-face--back"),
        u = t.querySelector(".partner-card-flipper");
      if (!(r && n && d && u)) return;
      ((d.innerHTML = (function (t, e) {
        const r = l(o(t));
        return [
          '<div class="partner-back-topbar">',
          '<span class="partner-back-brand">' +
            l(t.name) +
            " · PARTNER INSIGHTS</span>",
          '<button class="partner-back-close" type="button" aria-label="Flip back to ' +
            l(t.name) +
            ' storefront">',
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>',
          "</button></div>",
          '<div class="partner-widgets-stack">',
          '<section class="partner-widget partner-widget--map" aria-label="Store map">',
          '<div class="partner-widget-header"><span class="partner-widget-title">Store Locations</span>',
          '<span class="partner-store-badge">' +
            t.stores +
            " stores</span></div>",
          p(t),
          "</section>",
          '<section class="partner-widget partner-widget--chart" aria-label="Supply growth chart">',
          '<div class="partner-widget-header"><span class="partner-widget-title">Supply Chart</span>',
          '<span class="partner-growth-pill">+' + t.growth + "%</span></div>",
          '<div class="partner-chart-wrap" role="img" aria-label="Monthly supply volume, January through June">',
          c(t, e),
          '<span class="partner-chart-tooltip" role="status" aria-live="polite"></span>',
          "</div></section>",
          '<button class="partner-widget partner-widget--shelf" type="button" aria-label="Open shelf placement photo for ' +
            l(t.name) +
            '">',
          '<span class="partner-widget-header"><span class="partner-widget-title">Shelf Photo</span></span>',
          '<span class="partner-shelf-thumb"><img src="' +
            r +
            '" alt="Strawberry beverage product placement at ' +
            l(t.name) +
            '" loading="lazy">',
          '<span class="partner-shelf-play" aria-hidden="true">▶</span>',
          '<span class="partner-shelf-tag">Shelf placement · Preview</span></span>',
          "</button>",
          "</div>",
        ].join("");
      })(r, e)),
        d.setAttribute("role", "group"),
        d.setAttribute("aria-label", r.name + " analytics dashboard"),
        m(d, !1),
        m(n, !0),
        (function (t) {
          const e = t.querySelector(".partner-map-canvas");
          if (!e) return;
          const r = e.querySelector(".partner-map-tooltip"),
            a = Array.from(e.querySelectorAll(".partner-map-pin"));
          let n = null;
          function i(t) {
            ((r.textContent = t.dataset.city + " — " + t.dataset.stock),
              r.classList.add("is-visible"),
              a.forEach(function (e) {
                e.classList.toggle("is-active", e === t);
              }));
          }
          function s(t, e) {
            (e || (!n && document.activeElement !== t)) &&
              (r.classList.remove("is-visible"),
              a.forEach(function (t) {
                t.classList.remove("is-active");
              }));
          }
          a.forEach(function (t) {
            (t.addEventListener("mouseenter", function () {
              i(t);
            }),
              t.addEventListener("mouseleave", function () {
                s(t);
              }),
              t.addEventListener("focus", function () {
                i(t);
              }),
              t.addEventListener("blur", function () {
                s(t);
              }),
              t.addEventListener("click", function (e) {
                (e.stopPropagation(),
                  (n = n === t ? null : t),
                  n ? i(t) : s(t, !0));
              }));
          });
        })(t),
        (function (t, e) {
          const r = t.querySelector(".partner-chart-wrap");
          if (!r) return;
          const a = r.querySelector(".partner-chart-svg"),
            n = r.querySelector(".partner-chart-crosshair"),
            i = r.querySelector(".partner-chart-point"),
            o = r.querySelector(".partner-chart-tooltip");
          function l(t) {
            const a = r.getBoundingClientRect(),
              l = Math.max(0, Math.min(1, (t.clientX - a.left) / a.width)),
              c = Math.round(l * (e.supply.length - 1)),
              p = 15 + 42 * c,
              d = 76 - (e.supply[c] / 100) * 62;
            (n.setAttribute("x1", String(p)),
              n.setAttribute("x2", String(p)),
              i.setAttribute("cx", String(p)),
              i.setAttribute("cy", String(d)),
              (o.textContent = s[c] + " · " + e.supply[c] + " cases"),
              (o.style.left =
                Math.max(8, Math.min(a.width - 92, l * a.width)) + "px"),
              r.classList.add("is-hovering"));
          }
          (r.addEventListener("pointermove", l),
            r.addEventListener("pointerleave", function () {
              r.classList.remove("is-hovering");
            }),
            r.addEventListener("click", function (t) {
              (t.stopPropagation(), l(t));
            }),
            a &&
              a.setAttribute("aria-label", e.name + " monthly supply volumes"));
        })(t, r),
        n.addEventListener("click", function () {
          x(t, !0, !0);
        }),
        n.addEventListener("keydown", function (e) {
          ("Enter" !== e.key && " " !== e.key) ||
            (e.preventDefault(), x(t, !0, !0));
        }),
        d.querySelectorAll(".partner-widget").forEach(function (t) {
          t.addEventListener("click", function (t) {
            t.stopPropagation();
          });
        }),
        d.addEventListener("click", function (e) {
          e.target.closest(".partner-widget, .partner-back-close") ||
            x(t, !1, !0);
        }));
      d.querySelector(".partner-back-close").addEventListener(
        "click",
        function (e) {
          (e.stopPropagation(), x(t, !1, !0));
        },
      );
      const h = d.querySelector(".partner-widget--shelf");
      if (
        (h.addEventListener("click", function (t) {
          (t.stopPropagation(), k(r, h));
        }),
        a)
      ) {
        const e = t.querySelector(".partner-card-tilt"),
          r = t.querySelector(".partner-glare"),
          a = t.querySelector(".partner-card-scene");
        (a.addEventListener("pointermove", function (n) {
          if (t.classList.contains("is-flipped")) return;
          const i = a.getBoundingClientRect();
          if (!i.width || !i.height) return;
          const s = (n.clientX - i.left) / i.width,
            o = (n.clientY - i.top) / i.height,
            l = 12 * (0.5 - o),
            c = 12 * (s - 0.5);
          (e.style.setProperty("--tilt-rx", l.toFixed(2) + "deg"),
            e.style.setProperty("--tilt-ry", c.toFixed(2) + "deg"),
            r &&
              (r.style.setProperty("--glare-x", (100 * s).toFixed(1) + "%"),
              r.style.setProperty("--glare-y", (100 * o).toFixed(1) + "%")));
        }),
          a.addEventListener("pointerleave", function () {
            v(t);
          }));
      }
    }),
    d.addEventListener("click", function (t) {
      t.target.closest("[data-lightbox-close]") && S(!0);
    }),
    document.addEventListener("keydown", function (t) {
      if (d.classList.contains("is-open")) {
        if ("Escape" === t.key) return (t.preventDefault(), void S(!0));
        if ("Tab" === t.key) {
          const e = Array.from(
              u.querySelectorAll(
                'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
              ),
            ).filter(function (t) {
              return !t.hasAttribute("hidden");
            }),
            r = e[0],
            a = e[e.length - 1];
          t.shiftKey && document.activeElement === r
            ? (t.preventDefault(), a.focus())
            : t.shiftKey ||
              document.activeElement !== a ||
              (t.preventDefault(), r.focus());
        }
      }
    }),
    !r)
  ) {
    let t = 0;
    (window.addEventListener(
      "scroll",
      function () {
        t ||
          (t = requestAnimationFrame(function () {
            ((t = 0), w());
          }));
      },
      { passive: !0 },
    ),
      w());
  }
  if ("IntersectionObserver" in window) {
    const t = new IntersectionObserver(
      function (e) {
        e.forEach(function (e) {
          e.isIntersecting &&
            (e.target.classList.add("is-visible"), t.unobserve(e.target));
        });
      },
      { threshold: 0.08 },
    );
    e.forEach(function (e, r) {
      (t.observe(e), (e.style.transitionDelay = Math.min(90 * r, 270) + "ms"));
    });
  } else
    e.forEach(function (t) {
      t.classList.add("is-visible");
    });
});
