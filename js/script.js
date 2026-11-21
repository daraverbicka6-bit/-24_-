document.addEventListener("DOMContentLoaded", function () {
    const burgerBtn = document.getElementById("burgerBtn");
    const navMenu = document.getElementById("navMenu");
    const overlay = document.getElementById("overlay");
    const menuLinks = document.querySelectorAll(".menu-link");

    function setMenuState(isOpen) {
        if (!navMenu || !overlay) return;
        navMenu.classList.toggle("active", isOpen);
        overlay.classList.toggle("active", isOpen);
        document.body.style.overflow = isOpen ? "hidden" : "";
    }

    if (burgerBtn && navMenu && overlay) {
        burgerBtn.addEventListener("click", function () {
            setMenuState(!navMenu.classList.contains("active"));
        });

        overlay.addEventListener("click", function () {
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
                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
            setMenuState(false);
        });
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && navMenu && navMenu.classList.contains("active")) {
            setMenuState(false);
        }
    });

    const heroInfo = document.querySelector(".hero--info");
    const strawberryPhoto = document.querySelector(".strawberry-photo");

    if (heroInfo) heroInfo.classList.add("active");
    if (strawberryPhoto) strawberryPhoto.classList.add("active");

    /* 2-й блок (Коктейлі) */
    (function () {
        function initCocktailsScroll() {
            const section = document.querySelector(".features");
            const cards = document.querySelectorAll(".features .invo .block");

            if (!section || cards.length === 0) return;

            function animateCocktails() {
                if (window.innerWidth <= 1024) {
                    cards.forEach(function (card) {
                        card.style.opacity = "1";
                        card.style.transform = "none";
                    });
                    return;
                }

                const rect = section.getBoundingClientRect();
                const scrollableDistance = section.offsetHeight - window.innerHeight;

                if (scrollableDistance <= 0) {
                    cards.forEach(function (card) {
                        card.style.opacity = "1";
                        card.style.transform = "none";
                    });
                    return;
                }

                let progress = -rect.top / scrollableDistance;
                progress = Math.max(0, Math.min(1, progress));

                cards.forEach(function (card, i) {
                    const start = i * 0.16;
                    const duration = 0.35;
                    let itemProgress = (progress - start) / duration;
                    itemProgress = Math.max(0, Math.min(1, itemProgress));

                    const c1 = 1.70158;
                    const c3 = c1 + 1;
                    const ease = 1 + c3 * Math.pow(itemProgress - 1, 3) + c1 * Math.pow(itemProgress - 1, 2);

                    const translateY = 180 * (1 - ease);
                    const rotate = (i % 2 === 0 ? -8 : 8) * (1 - itemProgress);
                    const scale = 0.75 + 0.25 * ease;

                    card.style.opacity = String(Math.min(1, itemProgress * 1.5));
                    card.style.transform = `translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`;
                });
            }

            window.addEventListener("scroll", animateCocktails, { passive: true });
            window.addEventListener("resize", animateCocktails);
            animateCocktails();
        }

        initCocktailsScroll();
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