document.addEventListener("DOMContentLoaded", function () {
    const burgerBtn = document.getElementById("burgerBtn");
    const navMenu = document.getElementById("navMenu");
    const overlay = document.getElementById("overlay");
    const menuLinks = document.querySelectorAll(".menu-link");

    function toggleMenu() {
        navMenu.classList.toggle("active");
        overlay.classList.toggle("active");
    }

    if (burgerBtn) {
        burgerBtn.addEventListener("click", toggleMenu);
    }

    if (overlay) {
        overlay.addEventListener("click", toggleMenu);
    }

    menuLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (targetId.startsWith("#") && targetId.length > 1) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }

            if (navMenu.classList.contains("active")) {
                toggleMenu();
            }
        });
    });

    const heroInfo = document.querySelector(".hero--info");
    const strawberryPhoto = document.querySelector(".strawberry-photo");

    if (heroInfo && strawberryPhoto) {
        setTimeout(() => {
            strawberryPhoto.classList.add("active");
            heroInfo.classList.add("active");
        }, 100);
    }

    /* 2-й блок (Коктейлі) */
    (function() {
        function initCocktailsScroll() {
            const section = document.querySelector(".features");
            const cards = document.querySelectorAll(".features .invo .block");

            if (!section || cards.length === 0) return;

            function animateCocktails() {
                if (window.innerWidth <= 1024) {
                    cards.forEach(card => {
                        card.style.opacity = "1";
                        card.style.transform = "none";
                    });
                    return;
                }

                const rect = section.getBoundingClientRect();
                const scrollableDistance = section.offsetHeight - window.innerHeight;

                if (scrollableDistance <= 0) return;

                let progress = -rect.top / scrollableDistance;
                progress = Math.max(0, Math.min(1, progress));

                cards.forEach((card, i) => {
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

                    card.style.opacity = Math.min(1, itemProgress * 1.5);
                    card.style.transform = `translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`;
                });
            }

            window.addEventListener("scroll", animateCocktails, { passive: true });
            window.addEventListener("resize", animateCocktails);
            animateCocktails();
        }

        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", initCocktailsScroll);
        } else {
            initCocktailsScroll();
        }
    })();

    /* Анімація для 3-го блоку (#about) та 4-го блоку (.farm-section) */
    const animatedSections = document.querySelectorAll('#about, .farm-section');

    if (animatedSections.length > 0) {
        const observerOptions = {
            root: null,
            threshold: 0.2
        };

        const sectionObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedSections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    /* Анімація для 5-го блоку (.button-section / Investors and Partners) */
    const partnerSection = document.querySelector('.button-section');
    const partnerBlocks = document.querySelectorAll('.button-section .invo .block');

    if (partnerSection && partnerBlocks.length > 0) {
        const partnerObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    partnerBlocks.forEach((block, index) => {
                        setTimeout(() => {
                            block.classList.add('visible');
                        }, index * 150);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        partnerObserver.observe(partnerSection);
    }
});