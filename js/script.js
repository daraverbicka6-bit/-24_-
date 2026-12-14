document.addEventListener("DOMContentLoaded", function () {
  const e = document.getElementById("burgerBtn"),
    t = document.getElementById("drawerCloseBtn"),
    n = document.getElementById("navMenu"),
    o = document.getElementById("overlay"),
    i = document.querySelectorAll(".menu-link"),
    s = document.querySelectorAll(".nav-menu ul li, .desktop-nav ul li"),
    c = document.getElementById("themeToggleBtn"),
    r = document.getElementById("themeToggleLabel");
  function a(e) {
    (document.body.classList.toggle("dark-theme", e),
      r && (r.textContent = e ? "Light" : "Dark"),
      c && c.setAttribute("aria-pressed", String(e)));
  }
  function d(e) {
    n &&
      o &&
      (n.classList.toggle("active", e),
      o.classList.toggle("active", e),
      (document.body.style.overflow = e ? "hidden" : ""));
  }
  function l(e) {
    s.forEach(function (t) {
      const n = t.querySelector("a");
      n && t.classList.toggle("active", n.getAttribute("href") === e);
    });
  }
  (a("dark" === localStorage.getItem("preferredTheme")),
    c &&
      c.addEventListener("click", function () {
        const e = !document.body.classList.contains("dark-theme");
        (a(e), localStorage.setItem("preferredTheme", e ? "dark" : "light"));
      }),
    e &&
      n &&
      o &&
      (e.addEventListener("click", function () {
        d(!n.classList.contains("active"));
      }),
      o.addEventListener("click", function () {
        d(!1);
      })),
    t &&
      t.addEventListener("click", function () {
        d(!1);
      }),
    i.forEach(function (e) {
      e.addEventListener("click", function (e) {
        const t = this.getAttribute("href");
        if (t && t.startsWith("#") && t.length > 1) {
          const n = document.querySelector(t);
          if (n)
            return (
              e.preventDefault(),
              l(t),
              d(!1),
              void n.scrollIntoView({ behavior: "smooth", block: "start" })
            );
        }
        d(!1);
      });
    }));
  const u = ["#home", "#features", "#about", "#farm", "#partners"]
    .map(function (e) {
      return document.querySelector(e);
    })
    .filter(Boolean);
  function m() {
    const e = window.scrollY + 0.35 * window.innerHeight;
    let t = "#home";
    (u.forEach(function (n) {
      e >= n.offsetTop && (t = "#" + n.id);
    }),
      l(t));
  }
  (window.addEventListener("scroll", m, { passive: !0 }),
    m(),
    document.addEventListener("keydown", function (e) {
      "Escape" === e.key && n && n.classList.contains("active") && d(!1);
    }));
  const f = document.querySelector(".hero--info"),
    g = document.querySelector(".strawberry-photo");
  (f && f.classList.add("active"),
    g && g.classList.add("active"),
    (function () {
      const e = document.getElementById("features"),
        t = Array.from(
          document.querySelectorAll(".flavors-thumbs .flavor-thumb"),
        ),
        n = document.getElementById("prevRecipe"),
        o = document.getElementById("nextRecipe"),
        i = document.getElementById("featuredDrinkImg"),
        s = document.getElementById("showcaseStage"),
        c = document.getElementById("showcaseAura"),
        r = document.getElementById("featuredDrinkTitle"),
        a = document.getElementById("featuredRecipeCard"),
        d = document.getElementById("featuredIngredients"),
        l = document.getElementById("featuredMethod"),
        u = document.getElementById("featuredServe");
      if (!e || 0 === t.length || !i || !r) return;
      let m = 0,
        f = null;
      function g(e) {
        const n = (e + t.length) % t.length;
        if (n === m && t[n].classList.contains("is-active")) return;
        m = n;
        const o = t[m];
        (t.forEach(function (e, t) {
          (e.classList.toggle("is-active", t === m),
            e.setAttribute("aria-selected", t === m ? "true" : "false"));
        }),
          i.classList.add("is-switching"),
          s &&
            (s.classList.add("is-switching"), (s.dataset.flavor = String(m))),
          r.classList.add("is-switching"),
          a && a.classList.add("is-switching"),
          clearTimeout(f),
          (f = setTimeout(function () {
            const e = o.dataset.img || "",
              t = o.dataset.title || "";
            ((i.src = e),
              (i.alt = t),
              (r.textContent = t),
              d && (d.textContent = o.dataset.ingredients || ""),
              l && (l.textContent = o.dataset.method || ""),
              u && (u.textContent = o.dataset.serve || ""),
              i.classList.remove("is-switching"),
              s && s.classList.remove("is-switching"),
              r.classList.remove("is-switching"),
              a && a.classList.remove("is-switching"));
          }, 140)));
      }
      (t.forEach(function (e, t) {
        e.addEventListener("click", function () {
          g(t);
        });
      }),
        n &&
          n.addEventListener("click", function () {
            g(m - 1);
          }),
        o &&
          o.addEventListener("click", function () {
            g(m + 1);
          }),
        e.addEventListener("keydown", function (e) {
          "ArrowLeft" === e.key ? g(m - 1) : "ArrowRight" === e.key && g(m + 1);
        }));
      const h = document.getElementById("flavorsShowcase"),
        v = Array.from(document.querySelectorAll(".parallax-layer"));
      if (
        h &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        let t = 0;
        (e.addEventListener("mousemove", function (e) {
          t ||
            (t = requestAnimationFrame(function () {
              t = 0;
              const n = h.getBoundingClientRect();
              if (!n.width || !n.height) return;
              const o = Math.max(
                  -1,
                  Math.min(1, ((e.clientX - n.left) / n.width) * 2 - 1),
                ),
                s = Math.max(
                  -1,
                  Math.min(1, ((e.clientY - n.top) / n.height) * 2 - 1),
                );
              (i.classList.contains("is-switching") ||
                (i.style.transform =
                  "translate3d(" +
                  (12 * o).toFixed(1) +
                  "px, " +
                  (9 * s).toFixed(1) +
                  "px, 0) rotateY(" +
                  (5.5 * o).toFixed(2) +
                  "deg) rotateX(" +
                  (4.2 * -s).toFixed(2) +
                  "deg)"),
                c &&
                  (c.style.transform =
                    "translate3d(" +
                    (18 * -o).toFixed(1) +
                    "px, " +
                    (14 * -s).toFixed(1) +
                    "px, 0)"),
                v.forEach(function (e) {
                  const t = parseFloat(e.dataset.depth || "0.5"),
                    n = parseFloat(e.dataset.rotate || "8"),
                    i = (o * t * 38).toFixed(1),
                    c = (s * t * 30).toFixed(1),
                    r = (o * n).toFixed(2);
                  e.style.transform =
                    "translate3d(" +
                    i +
                    "px, " +
                    c +
                    "px, 0) rotate(" +
                    r +
                    "deg)";
                }));
            }));
        }),
          e.addEventListener("mouseleave", function () {
            ((i.style.transform = ""),
              c && (c.style.transform = ""),
              v.forEach(function (e) {
                e.style.transform = "";
              }));
          }));
      }
    })());
  const h = document.querySelectorAll("#features, #about, .farm-section");
  if (h.length > 0) {
    function v() {
      const e = 0.92 * window.innerHeight;
      h.forEach(function (t) {
        if (window.innerWidth <= 1024 && "about" === t.id)
          return void t.classList.add("active");
        t.getBoundingClientRect().top <= e && t.classList.add("active");
      });
    }
    if ("IntersectionObserver" in window) {
      const p = new IntersectionObserver(
        function (e, t) {
          e.forEach(function (e) {
            e.isIntersecting &&
              (e.target.classList.add("active"), t.unobserve(e.target));
          });
        },
        { root: null, threshold: 0.05 },
      );
      h.forEach(function (e) {
        window.innerWidth <= 1024 && "about" === e.id
          ? e.classList.add("active")
          : p.observe(e);
      });
    }
    (window.addEventListener("scroll", v, { passive: !0 }), v());
  }
  const w = document.querySelector(".button-section"),
    y = document.querySelectorAll(".button-section .invo .block");
  let E = !1;
  if (w && y.length > 0) {
    function L() {
      E ||
        ((E = !0),
        y.forEach(function (e, t) {
          setTimeout(function () {
            e.classList.add("visible");
          }, 150 * t);
        }));
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (e, t) {
          e.forEach(function (e) {
            e.isIntersecting && (L(), t.unobserve(e.target));
          });
        },
        { threshold: 0.05 },
      ).observe(w);
    }
    window.addEventListener(
      "scroll",
      function () {
        w.getBoundingClientRect().top <= 0.9 * window.innerHeight && L();
      },
      { passive: !0 },
    );
  }
});
