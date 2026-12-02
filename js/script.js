document.addEventListener("DOMContentLoaded", function () {
    const burgerBtn = document.getElementById("burgerBtn");
    const drawerCloseBtn = document.getElementById("drawerCloseBtn");
    const navMenu = document.getElementById("navMenu");
    const overlay = document.getElementById("overlay");
    const menuLinks = document.querySelectorAll(".menu-link");
    const navItems = document.querySelectorAll(".nav-menu ul li, .desktop-nav ul li");
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeToggleLabel = document.getElementById("themeToggleLabel");

    function updateThemeUI(isDark) {
        document.body.classList.toggle("dark-theme", isDark);
        if (themeToggleLabel) {
            themeToggleLabel.textContent = isDark ? "Light" : "Dark";
        }
        if (themeToggleBtn) {
            themeToggleBtn.setAttribute("aria-pressed", String(isDark));
        }
    }

    const savedTheme = localStorage.getItem("preferredTheme");
    updateThemeUI(savedTheme === "dark");

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            const isDarkNow = !document.body.classList.contains("dark-theme");
            updateThemeUI(isDarkNow);
            localStorage.setItem("preferredTheme", isDarkNow ? "dark" : "light");
        });
    }

    function setMenuState(isOpen) {
        if (!navMenu || !overlay) return;
        navMenu.classList.toggle("active", isOpen);
        overlay.classList.toggle("active", isOpen);
        document.body.style.overflow = isOpen ? "hidden" : "";
    }

    function setActiveNavByHash(hash) {
        navItems.forEach(function (item) {
            const link = item.querySelector("a");
            if (link) {
                item.classList.toggle("active", link.getAttribute("href") === hash);
            }
        });
    }

    if (burgerBtn && navMenu && overlay) {
        burgerBtn.addEventListener("click", function () {
            setMenuState(!navMenu.classList.contains("active"));
        });

        overlay.addEventListener("click", function () {
            setMenuState(false);
        });
    }

    if (drawerCloseBtn) {
        drawerCloseBtn.addEventListener("click", function () {
            setMenuState(false);
        });
    }

    menuLinks.forEach(function (link) {
        link.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (targetId && targetId.startsWith("#") && targetId.length > 1) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    e.preventDefault();
                    setActiveNavByHash(targetId);
                    setMenuState(false);
                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                    return;
                }
            }
            setMenuState(false);
        });
    });

    const trackedSections = ["#home", "#features", "#about", "#farm", "#partners"]
        .map(function (id) { return document.querySelector(id); })
        .filter(Boolean);

    function updateActiveNavOnScroll() {
        const scrollPosition = window.scrollY + window.innerHeight * 0.35;
        let currentHash = "#home";

        trackedSections.forEach(function (section) {
            if (scrollPosition >= section.offsetTop) {
                currentHash = "#" + section.id;
            }
        });

        setActiveNavByHash(currentHash);
    }

    window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
    updateActiveNavOnScroll();

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && navMenu && navMenu.classList.contains("active")) {
            setMenuState(false);
        }
    });

    const heroInfo = document.querySelector(".hero--info");
    const strawberryPhoto = document.querySelector(".strawberry-photo");

    if (heroInfo) heroInfo.classList.add("active");
    if (strawberryPhoto) strawberryPhoto.classList.add("active");

    /* 2-й блок (Коктейлі: Split-екран, перемикання кліком і стрілками без скрол-анімації) */
    (function () {
        const section = document.getElementById("features");
        const thumbs = Array.from(document.querySelectorAll(".flavors-thumbs .flavor-thumb"));
        const prevBtn = document.getElementById("prevRecipe");
        const nextBtn = document.getElementById("nextRecipe");
        const imgEl = document.getElementById("featuredDrinkImg");
        const showcaseStage = document.getElementById("showcaseStage");
        const showcaseAura = document.getElementById("showcaseAura");
        const titleEl = document.getElementById("featuredDrinkTitle");
        const recipeCard = document.getElementById("featuredRecipeCard");
        const ingredientsEl = document.getElementById("featuredIngredients");
        const methodEl = document.getElementById("featuredMethod");
        const serveEl = document.getElementById("featuredServe");

        if (!section || thumbs.length === 0 || !imgEl || !titleEl) return;

        let activeIndex = 0;
        let switchTimer = null;

        function setActiveCocktail(index) {
            const nextIndex = (index + thumbs.length) % thumbs.length;
            if (nextIndex === activeIndex && thumbs[nextIndex].classList.contains("is-active")) {
                return;
            }
            activeIndex = nextIndex;

            const activeThumb = thumbs[activeIndex];
            thumbs.forEach(function (thumb, idx) {
                thumb.classList.toggle("is-active", idx === activeIndex);
                thumb.setAttribute("aria-selected", idx === activeIndex ? "true" : "false");
            });

            imgEl.classList.add("is-switching");
            if (showcaseStage) {
                showcaseStage.classList.add("is-switching");
                showcaseStage.dataset.flavor = String(activeIndex);
            }
            titleEl.classList.add("is-switching");
            if (recipeCard) recipeCard.classList.add("is-switching");

            clearTimeout(switchTimer);
            switchTimer = setTimeout(function () {
                const newSrc = activeThumb.dataset.img || "";
                const newTitle = activeThumb.dataset.title || "";

                imgEl.src = newSrc;
                imgEl.alt = newTitle;
                titleEl.textContent = newTitle;

                if (ingredientsEl) ingredientsEl.textContent = activeThumb.dataset.ingredients || "";
                if (methodEl) methodEl.textContent = activeThumb.dataset.method || "";
                if (serveEl) serveEl.textContent = activeThumb.dataset.serve || "";

                imgEl.classList.remove("is-switching");
                if (showcaseStage) showcaseStage.classList.remove("is-switching");
                titleEl.classList.remove("is-switching");
                if (recipeCard) recipeCard.classList.remove("is-switching");
            }, 140);
        }

        thumbs.forEach(function (thumb, idx) {
            thumb.addEventListener("click", function () {
                setActiveCocktail(idx);
            });
        });

        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                setActiveCocktail(activeIndex - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                setActiveCocktail(activeIndex + 1);
            });
        }

        section.addEventListener("keydown", function (e) {
            if (e.key === "ArrowLeft") {
                setActiveCocktail(activeIndex - 1);
            } else if (e.key === "ArrowRight") {
                setActiveCocktail(activeIndex + 1);
            }
        });

        /* Легкий паралакс коктейлю та окремих елементів за рухом курсора */
        const showcase = document.getElementById("flavorsShowcase");
        const parallaxLayers = Array.from(document.querySelectorAll(".parallax-layer"));
        const canParallax =
            showcase &&
            window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (canParallax) {
            let parallaxRaf = 0;

            section.addEventListener("mousemove", function (e) {
                if (parallaxRaf) return;
                parallaxRaf = requestAnimationFrame(function () {
                    parallaxRaf = 0;
                    const rect = showcase.getBoundingClientRect();
                    if (!rect.width || !rect.height) return;

                    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
                    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));

                    if (!imgEl.classList.contains("is-switching")) {
                        imgEl.style.transform =
                            "translate3d(" + (nx * 12).toFixed(1) + "px, " + (ny * 9).toFixed(1) + "px, 0) " +
                            "rotateY(" + (nx * 5.5).toFixed(2) + "deg) rotateX(" + (-ny * 4.2).toFixed(2) + "deg)";
                    }

                    if (showcaseAura) {
                        showcaseAura.style.transform =
                            "translate3d(" + (-nx * 18).toFixed(1) + "px, " + (-ny * 14).toFixed(1) + "px, 0)";
                    }

                    parallaxLayers.forEach(function (layer) {
                        const depth = parseFloat(layer.dataset.depth || "0.5");
                        const rot = parseFloat(layer.dataset.rotate || "8");
                        const moveX = (nx * depth * 38).toFixed(1);
                        const moveY = (ny * depth * 30).toFixed(1);
                        const angle = (nx * rot).toFixed(2);
                        layer.style.transform =
                            "translate3d(" + moveX + "px, " + moveY + "px, 0) rotate(" + angle + "deg)";
                    });
                });
            });

            section.addEventListener("mouseleave", function () {
                imgEl.style.transform = "";
                if (showcaseAura) showcaseAura.style.transform = "";
                parallaxLayers.forEach(function (layer) {
                    layer.style.transform = "";
                });
            });
        }
    })();

    /* Анімація появи для 2-го (#features), 3-го (#about) та 4-го (.farm-section) блоків */
    const animatedSections = document.querySelectorAll("#features, #about, .farm-section");

    if (animatedSections.length > 0) {
        function revealSections() {
            const triggerPoint = window.innerHeight * 0.92;
            animatedSections.forEach(function (sec) {
                if (window.innerWidth <= 1024 && sec.id === "about") {
                    sec.classList.add("active");
                    return;
                }
                const rect = sec.getBoundingClientRect();
                if (rect.top <= triggerPoint) {
                    sec.classList.add("active");
                }
            });
        }

        if ("IntersectionObserver" in window) {
            const sectionObserver = new IntersectionObserver(function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        observer.unobserve(entry.target);
                    }
                });
            }, { root: null, threshold: 0.05 });

            animatedSections.forEach(function (section) {
                if (window.innerWidth <= 1024 && section.id === "about") {
                    section.classList.add("active");
                } else {
                    sectionObserver.observe(section);
                }
            });
        }

        window.addEventListener("scroll", revealSections, { passive: true });
        revealSections();
    }

    /* Анімація для 5-го блоку (.button-section / Investors and Partners) */
    const partnerSection = document.querySelector(".button-section");
    const partnerBlocks = document.querySelectorAll(".button-section .invo .block");
    let partnersAnimated = false;

    if (partnerSection && partnerBlocks.length > 0) {
        function triggerPartners() {
            if (partnersAnimated) return;
            partnersAnimated = true;
            partnerBlocks.forEach(function (block, index) {
                setTimeout(function () {
                    block.classList.add("visible");
                }, index * 150);
            });
        }

        if ("IntersectionObserver" in window) {
            const partnerObserver = new IntersectionObserver(function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        triggerPartners();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.05 });

            partnerObserver.observe(partnerSection);
        }

        window.addEventListener("scroll", function () {
            const rect = partnerSection.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.9) {
                triggerPartners();
            }
        }, { passive: true });
    }
});