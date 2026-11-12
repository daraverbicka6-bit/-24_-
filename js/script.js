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

            // Прогрес прокрутки всередині липкого блоку (від 0 до 1)
            let progress = -rect.top / scrollableDistance;
            progress = Math.max(0, Math.min(1, progress));

            cards.forEach((card, i) => {
                // Кожен коктейль з'являється по черзі
                const start = i * 0.16;
                const duration = 0.35;
                let itemProgress = (progress - start) / duration;
                itemProgress = Math.max(0, Math.min(1, itemProgress));

                // Плавне сповільнення в кінці (easeOutBack - легкий ефект пружини)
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

});
