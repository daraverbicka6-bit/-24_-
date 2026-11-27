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

    /* 2-й блок (Коктейлі: плавний скрол на всіх пристроях + карусель зі стрілками і колещатком) */
    (function () {
        const section = document.querySelector(".features");
        const stickyWrapper = document.querySelector(".features-sticky-wrapper");
        const carousel = document.getElementById("cocktailsCarousel");
        const cards = Array.from(document.querySelectorAll(".features .invo .block"));
        const prevBtn = document.getElementById("prevRecipe");
        const nextBtn = document.getElementById("nextRecipe");
        const titleEl = section ? section.querySelector("h2") : null;

        if (!section || cards.length === 0) return;

        let activeIndex = 0;
        let wheelLock = false;
        let isHoveringZone = false;

        function setActiveCocktail(index) {
            activeIndex = (index + cards.length) % cards.length;

            cards.forEach(function (card, idx) {
                card.classList.toggle("is-active", idx === activeIndex);
            });

            if (carousel) {
                carousel.classList.add("carousel-engaged");
                cards.forEach(function (card) {
                    card.style.opacity = "";
                    card.style.transform = "";
                });
            }
        }

        function animateCocktails() {
            const rect = section.getBoundingClientRect();
            const scrollableDistance = section.offsetHeight - window.innerHeight;

            let progress = 1;
            if (scrollableDistance > 0) {
                progress = -rect.top / scrollableDistance;
                progress = Math.max(0, Math.min(1, progress));
            }

            if (titleEl) {
                const titleEase = Math.min(1, progress * 3.5);
                titleEl.style.opacity = String(0.2 + 0.8 * titleEase);
                titleEl.style.transform = `translateY(${(1 - titleEase) * 20}px)`;
            }

            const isCarouselEngaged =
                carousel &&
                (carousel.classList.contains("carousel-engaged") || carousel.matches(":hover"));

            if (isCarouselEngaged) {
                cards.forEach(function (card) {
                    card.style.opacity = "";
                    card.style.transform = "";
                });
                return;
            }

            cards.forEach(function (card, i) {
                const start = i * 0.14;
                const duration = 0.38;
                let itemProgress = (progress - start) / duration;
                itemProgress = Math.max(0, Math.min(1, itemProgress));

                const ease = 1 - Math.pow(1 - itemProgress, 3);
                const yDistance = window.innerWidth <= 1024 ? 65 : 130;
                const translateY = yDistance * (1 - ease);
                const rotate = (i % 2 === 0 ? -4 : 4) * (1 - itemProgress);
                const scale = 0.88 + 0.12 * ease;

                card.style.opacity = String(Math.min(1, 0.15 + itemProgress * 1.1));
                card.style.transform = `translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`;
            });
        }

        window.addEventListener("scroll", animateCocktails, { passive: true });
        window.addEventListener("resize", animateCocktails);
        animateCocktails();

        if (!carousel) return;

        const hoverZone = stickyWrapper || carousel;

        hoverZone.addEventListener("mouseenter", function () {
            isHoveringZone = true;
        });

        hoverZone.addEventListener("mouseleave", function () {
            isHoveringZone = false;
            carousel.classList.remove("carousel-engaged");
            animateCocktails();
        });

        cards.forEach(function (card, idx) {
            card.addEventListener("mouseenter", function () {
                isHoveringZone = true;
                carousel.classList.remove("carousel-engaged");
                activeIndex = idx;
                cards.forEach(function (c, i) {
                    c.classList.toggle("is-active", i === activeIndex);
                });
            });

            card.addEventListener("click", function () {
                setActiveCocktail(idx);
            });
        });

        if (prevBtn) {
            prevBtn.addEventListener("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                setActiveCocktail(activeIndex - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                setActiveCocktail(activeIndex + 1);
            });
        }

        hoverZone.addEventListener("wheel", function (e) {
            if (!isHoveringZone && !hoverZone.matches(":hover")) return;

            const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
            if (Math.abs(delta) < 6) return;

            const goingNext = delta > 0;
            const atLast = activeIndex === cards.length - 1;
            const atFirst = activeIndex === 0;

            if ((goingNext && atLast) || (!goingNext && atFirst)) {
                return;
            }

            e.preventDefault();

            if (wheelLock) return;
            wheelLock = true;

            setActiveCocktail(goingNext ? activeIndex + 1 : activeIndex - 1);

            setTimeout(function () {
                wheelLock = false;
            }, 380);
        }, { passive: false });
    })();

    /* Анімація для 3-го блоку (#about) та 4-го блоку (.farm-section) */
    const animatedSections = document.querySelectorAll("#about, .farm-section");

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