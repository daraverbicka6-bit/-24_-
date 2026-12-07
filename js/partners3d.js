document.addEventListener("DOMContentLoaded", function () {
    const section = document.getElementById("partners");
    const slots = Array.from(document.querySelectorAll(".partner-slot"));
    if (!section || slots.length === 0) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canTilt =
        !reducedMotion &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // / --- ЗАПАСНЕ ФОТО (якщо для якогось магазинчика не вказано своє) ---
    const defaultShelfImage = "img/Strawberrycase.jpe";

    const partners = {
        walmart: {
            name: "Walmart",
            stores: 142,
            growth: 48,
            // / --- ВСТАВИТИ ФОТКУ ДЛЯ WALMART (зворот картки та велике вікно) ---
            shelfImage: "img/wolmart1.jpg",
            // / --- ВСТАВИТИ ФОТКУ ДЛЯ WALMART (опційно: окреме фото тільки для великого вікна) ---
            modalImage: "",
            cities: [
                ["Bentonville", "In Stock", 18, 30],
                ["Dallas", "In Stock", 39, 48],
                ["Chicago", "In Stock", 57, 28],
                ["Atlanta", "In Stock", 68, 61],
                ["Denver", "Restocking", 47, 42],
                ["Los Angeles", "In Stock", 22, 61],
                ["New York", "In Stock", 82, 35]
            ],
            supply: [38, 46, 44, 63, 72, 86]
        },
        "harris-teeter": {
            name: "Harris Teeter",
            stores: 64,
            growth: 35,
            // / --- ВСТАВИТИ ФОТКУ ДЛЯ HARRIS TEETER (зворот картки та велике вікно) ---
            shelfImage: "img/Harris Teeter1 1.jpg",
            // / --- ВСТАВИТИ ФОТКУ ДЛЯ HARRIS TEETER (опційно: окреме фото тільки для великого вікна) ---
            modalImage: "",
            cities: [
                ["Charlotte", "In Stock", 72, 59],
                ["Raleigh", "In Stock", 78, 47],
                ["Richmond", "In Stock", 78, 34],
                ["Washington, D.C.", "In Stock", 71, 28],
                ["Nashville", "Restocking", 56, 48],
                ["Atlanta", "In Stock", 63, 66]
            ],
            supply: [32, 39, 51, 49, 62, 74]
        },
        "whole-foods": {
            name: "Whole Foods Market",
            stores: 89,
            growth: 62,
            // / --- ВСТАВИТИ ФОТКУ ДЛЯ WHOLE FOODS MARKET (зворот картки та велике вікно) ---
            shelfImage: "img/Whole Foods Market1 1.jpg",
            // / --- ВСТАВИТИ ФОТКУ ДЛЯ WHOLE FOODS MARKET (опційно: окреме фото тільки для великого вікна) ---
            modalImage: "",
            cities: [
                ["Seattle", "In Stock", 20, 20],
                ["Portland", "In Stock", 18, 31],
                ["Austin", "In Stock", 47, 61],
                ["Chicago", "Restocking", 59, 34],
                ["Miami", "In Stock", 73, 79],
                ["Boston", "In Stock", 82, 25],
                ["New York", "In Stock", 78, 34]
            ],
            supply: [28, 43, 40, 61, 70, 91]
        },
        "agata-valentina": {
            name: "Agata & Valentina",
            stores: 12,
            growth: 29,
            // / --- ВСТАВИТИ ФОТКУ ДЛЯ AGATA & VALENTINA (зворот картки та велике вікно) ---
            shelfImage: "img/Agata & Valentina1 1.jpg",
            // / --- ВСТАВИТИ ФОТКУ ДЛЯ AGATA & VALENTINA (опційно: окреме фото тільки для великого вікна) ---
            modalImage: "",
            cities: [
                ["Upper East Side", "In Stock", 75, 28],
                ["Brooklyn", "In Stock", 68, 47],
                ["Midtown Manhattan", "In Stock", 78, 38],
                ["Queens", "Restocking", 84, 48],
                ["Hoboken", "In Stock", 65, 34],
                ["Jersey City", "In Stock", 62, 42]
            ],
            supply: [24, 33, 38, 45, 59, 68]
        }
    };
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

    function getPartnerShelfImage(partner) {
        return partner && partner.shelfImage ? partner.shelfImage : defaultShelfImage;
    }

    function getPartnerModalImage(partner) {
        if (partner && partner.modalImage) return partner.modalImage;
        return getPartnerShelfImage(partner);
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }

    function smoothPath(points) {
        return points.reduce(function (path, point, index) {
            if (index === 0) return "M " + point.x + " " + point.y;
            const previous = points[index - 1];
            const before = points[index - 2] || previous;
            const after = points[index + 1] || point;
            const controlOneX = previous.x + (point.x - before.x) / 6;
            const controlOneY = previous.y + (point.y - before.y) / 6;
            const controlTwoX = point.x - (after.x - previous.x) / 6;
            const controlTwoY = point.y - (after.y - previous.y) / 6;
            return path + " C " + controlOneX + " " + controlOneY +
                ", " + controlTwoX + " " + controlTwoY +
                ", " + point.x + " " + point.y;
        }, "");
    }

    function chartMarkup(partner, index) {
        const points = partner.supply.map(function (volume, pointIndex) {
            return {
                x: 15 + pointIndex * 42,
                y: 76 - (volume / 100) * 62
            };
        });
        const line = smoothPath(points);
        const area = line + " L 225 82 L 15 82 Z";
        const gradientId = "partner-chart-fill-" + index;

        return [
            '<svg class="partner-chart-svg" viewBox="0 0 240 90" preserveAspectRatio="none" aria-hidden="true">',
            '<defs><linearGradient id="' + gradientId + '" x1="0" x2="0" y1="0" y2="1">',
            '<stop offset="0%" stop-color="#f2aaa5" stop-opacity=".34"></stop>',
            '<stop offset="100%" stop-color="#f2aaa5" stop-opacity="0"></stop>',
            "</linearGradient></defs>",
            '<path class="partner-chart-gridline" d="M 12 20 H 228 M 12 40 H 228 M 12 60 H 228 M 12 80 H 228"></path>',
            '<path class="partner-chart-area" d="' + area + '" fill="url(#' + gradientId + ')"></path>',
            '<path class="partner-chart-line" d="' + line + '"></path>',
            '<line class="partner-chart-crosshair" x1="15" y1="10" x2="15" y2="82"></line>',
            '<circle class="partner-chart-point" cx="15" cy="' + points[0].y + '" r="3.2"></circle>',
            "</svg>"
        ].join("");
    }

    function mapMarkup(partner) {
        const pins = partner.cities.map(function (city) {
            return [
                '<button class="partner-map-pin" type="button" style="left:' + city[2] + "%;top:" + city[3] + '%"',
                ' aria-label="' + escapeHTML(city[0] + " — " + city[1]) + '"',
                ' data-city="' + escapeHTML(city[0]) + '" data-stock="' + escapeHTML(city[1]) + '">',
                '<span class="partner-map-pin-pulse" aria-hidden="true"></span>',
                '<span class="partner-map-pin-dot" aria-hidden="true"></span></button>'
            ].join("");
        }).join("");

        return [
            '<div class="partner-map-canvas" aria-label="Store locations">',
            '<svg class="partner-map-svg" viewBox="0 0 240 140" preserveAspectRatio="none" aria-hidden="true">',
            '<path fill="#dcd7cf" d="M18 29 38 18 55 23 72 16 89 25 108 19 124 26 145 20 163 29 180 25 193 35 218 33 224 48 215 58 220 70 208 81 207 98 193 108 188 123 172 119 157 128 144 121 126 124 111 116 93 120 79 108 61 110 50 99 37 96 34 79 23 68 27 52 16 43Z"></path>',
            '<path fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2" d="M35 42 C70 57 90 40 122 54 S170 81 208 59 M45 91 C76 72 105 93 132 78 S173 57 196 89 M85 24 C99 48 80 66 101 109 M158 26 C144 51 171 78 151 119"></path>',
            '<path fill="none" stroke="rgba(154,146,138,.42)" stroke-width="1" stroke-dasharray="3 4" d="M27 72 C75 67 108 62 216 75 M67 26 C74 49 75 78 83 105 M127 26 C119 53 131 88 122 117"></path>',
            "</svg>",
            pins,
            '<span class="partner-map-tooltip" role="status" aria-live="polite"></span>',
            "</div>"
        ].join("");
    }

    function dashboardMarkup(partner, index) {
        const shelfSrc = escapeHTML(getPartnerShelfImage(partner));

        return [
            '<div class="partner-back-topbar">',
            '<span class="partner-back-brand">' + escapeHTML(partner.name) + " · PARTNER INSIGHTS</span>",
            '<button class="partner-back-close" type="button" aria-label="Flip back to ' + escapeHTML(partner.name) + ' storefront">',
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>',
            "</button></div>",
            '<div class="partner-widgets-stack">',
            '<section class="partner-widget partner-widget--map" aria-label="Store map">',
            '<div class="partner-widget-header"><span class="partner-widget-title">Store Locations</span>',
            '<span class="partner-store-badge">' + partner.stores + " stores</span></div>",
            mapMarkup(partner),
            "</section>",
            '<section class="partner-widget partner-widget--chart" aria-label="Supply growth chart">',
            '<div class="partner-widget-header"><span class="partner-widget-title">Supply Chart</span>',
            '<span class="partner-growth-pill">+' + partner.growth + "%</span></div>",
            '<div class="partner-chart-wrap" role="img" aria-label="Monthly supply volume, January through June">',
            chartMarkup(partner, index),
            '<span class="partner-chart-tooltip" role="status" aria-live="polite"></span>',
            "</div></section>",
            '<button class="partner-widget partner-widget--shelf" type="button" aria-label="Open shelf placement photo for ' + escapeHTML(partner.name) + '">',
            '<span class="partner-widget-header"><span class="partner-widget-title">Shelf Photo</span></span>',
            '<span class="partner-shelf-thumb"><img src="' + shelfSrc + '" alt="Strawberry beverage product placement at ' + escapeHTML(partner.name) + '" loading="lazy">',
            '<span class="partner-shelf-play" aria-hidden="true">▶</span>',
            '<span class="partner-shelf-tag">Shelf placement · Preview</span></span>',
            "</button>",
            "</div>"
        ].join("");
    }

    function createLightbox() {
        const lightbox = document.createElement("div");
        lightbox.className = "partner-lightbox";
        lightbox.setAttribute("aria-hidden", "true");
        lightbox.innerHTML = [
            '<div class="partner-lightbox-backdrop" data-lightbox-close></div>',
            '<div class="partner-lightbox-dialog" role="dialog" aria-modal="true" aria-labelledby="partnerLightboxTitle" aria-describedby="partnerLightboxDesc" tabindex="-1">',
            '<button class="partner-lightbox-close" type="button" aria-label="Close shelf photo" data-lightbox-close>',
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>',
            "</button>",
            '<div class="partner-lightbox-media"><img class="partner-lightbox-image" src="' + escapeHTML(defaultShelfImage) + '" alt="">',
            '<div class="partner-lightbox-media-overlay"></div><span class="partner-lightbox-live-badge">IN-STORE PREVIEW</span></div>',
            '<div class="partner-lightbox-body">',
            '<div class="partner-lightbox-meta"><div><span class="partner-lightbox-kicker">Retail partner showcase</span>',
            '<h3 class="partner-lightbox-title" id="partnerLightboxTitle"></h3></div>',
            '<div class="partner-lightbox-stats"><span class="partner-lightbox-pill partner-lightbox-pill--stores"></span>',
            '<span class="partner-lightbox-pill partner-lightbox-pill--growth"></span></div></div>',
            '<p class="partner-lightbox-desc" id="partnerLightboxDesc">Strawberry beverage shelf placement preview.</p>',
            '<div class="partner-lightbox-footer"><span>Retail placement · Strawberry collection</span>',
            '<span class="partner-lightbox-esc-hint">Press <kbd>ESC</kbd> to close</span></div>',
            "</div></div>"
        ].join("");
        document.body.appendChild(lightbox);
        return lightbox;
    }

    const lightbox = createLightbox();
    const lightboxDialog = lightbox.querySelector(".partner-lightbox-dialog");
    const lightboxImage = lightbox.querySelector(".partner-lightbox-image");
    const lightboxTitle = lightbox.querySelector(".partner-lightbox-title");
    const storesPill = lightbox.querySelector(".partner-lightbox-pill--stores");
    const growthPill = lightbox.querySelector(".partner-lightbox-pill--growth");
    let lightboxTrigger = null;

    function setFaceInteractive(face, enabled) {
        face.setAttribute("aria-hidden", String(!enabled));
        if ("inert" in face) face.inert = !enabled;
        const focusableElements = Array.from(face.querySelectorAll(
            '[tabindex], button, a, input, select, textarea'
        ));
        if (face.matches('[tabindex], button, a, input, select, textarea')) {
            focusableElements.unshift(face);
        }
        focusableElements.forEach(function (element) {
            if (!enabled) {
                if (!element.hasAttribute("data-partner-tabindex")) {
                    element.dataset.partnerTabindex = element.getAttribute("tabindex") === null
                        ? "none"
                        : element.getAttribute("tabindex");
                }
                element.setAttribute("tabindex", "-1");
            } else if (element.hasAttribute("data-partner-tabindex")) {
                const originalTabindex = element.dataset.partnerTabindex;
                if (originalTabindex === "none") {
                    element.removeAttribute("tabindex");
                } else {
                    element.setAttribute("tabindex", originalTabindex);
                }
                delete element.dataset.partnerTabindex;
            }
        });
    }

    function resetTilt(slot) {
        const tilt = slot.querySelector(".partner-card-tilt");
        const glare = slot.querySelector(".partner-glare");
        if (tilt) {
            tilt.style.setProperty("--tilt-rx", "0deg");
            tilt.style.setProperty("--tilt-ry", "0deg");
        }
        if (glare) {
            glare.style.setProperty("--glare-x", "50%");
            glare.style.setProperty("--glare-y", "50%");
        }
    }

    function animateChart(slot) {
        const line = slot.querySelector(".partner-chart-line");
        const wrap = slot.querySelector(".partner-chart-wrap");
        if (!line || !wrap) return;

        if (reducedMotion || typeof line.getTotalLength !== "function") {
            line.style.strokeDasharray = "";
            line.style.strokeDashoffset = "0";
            return;
        }

        const length = line.getTotalLength();
        line.style.transition = "none";
        line.style.strokeDasharray = String(length);
        line.style.strokeDashoffset = String(length);
        requestAnimationFrame(function () {
            line.style.transition = "stroke-dashoffset 1.15s cubic-bezier(.22, 1, .36, 1) .18s";
            line.style.strokeDashoffset = "0";
        });
        wrap.classList.remove("is-hovering");
    }

    function setFlipped(slot, isFlipped, focusTarget) {
        const front = slot.querySelector(".partner-face--front");
        const back = slot.querySelector(".partner-face--back");
        const flipControl = slot.querySelector(".partner-card-flipper");
        if (!front || !back || !flipControl) return;

        slot.classList.toggle("is-flipped", isFlipped);
        front.setAttribute("aria-pressed", String(isFlipped));
        setFaceInteractive(front, !isFlipped);
        setFaceInteractive(back, isFlipped);
        if (isFlipped) {
            resetTilt(slot);
            animateChart(slot);
            if (focusTarget) {
                const closeButton = back.querySelector(".partner-back-close");
                if (closeButton) closeButton.focus();
            }
        } else if (focusTarget) {
            front.focus();
        }
    }

    function closeLightbox(restoreFocus) {
        if (!lightbox.classList.contains("is-open")) return;
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (restoreFocus && lightboxTrigger && lightboxTrigger.isConnected) {
            lightboxTrigger.focus();
        }
        lightboxTrigger = null;
    }

    function openLightbox(partner, trigger) {
        lightboxTrigger = trigger;
        lightboxImage.src = getPartnerModalImage(partner);
        lightboxImage.alt = "Strawberry beverage shelf placement at " + partner.name;
        lightboxTitle.textContent = partner.name;
        storesPill.textContent = partner.stores + " stores";
        growthPill.textContent = "+" + partner.growth + "% growth";
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        lightbox.querySelector(".partner-lightbox-close").focus();
    }

    function bindMap(slot) {
        const map = slot.querySelector(".partner-map-canvas");
        if (!map) return;
        const tooltip = map.querySelector(".partner-map-tooltip");
        const pins = Array.from(map.querySelectorAll(".partner-map-pin"));
        let activePin = null;

        function showPin(pin) {
            tooltip.textContent = pin.dataset.city + " — " + pin.dataset.stock;
            tooltip.classList.add("is-visible");
            pins.forEach(function (item) {
                item.classList.toggle("is-active", item === pin);
            });
        }

        function hidePin(pin, force) {
            if (!force && (activePin || document.activeElement === pin)) return;
            tooltip.classList.remove("is-visible");
            pins.forEach(function (item) { item.classList.remove("is-active"); });
        }

        pins.forEach(function (pin) {
            pin.addEventListener("mouseenter", function () { showPin(pin); });
            pin.addEventListener("mouseleave", function () { hidePin(pin); });
            pin.addEventListener("focus", function () { showPin(pin); });
            pin.addEventListener("blur", function () { hidePin(pin); });
            pin.addEventListener("click", function (event) {
                event.stopPropagation();
                activePin = activePin === pin ? null : pin;
                if (activePin) showPin(pin);
                else hidePin(pin, true);
            });
        });
    }

    function bindChart(slot, partner) {
        const wrap = slot.querySelector(".partner-chart-wrap");
        if (!wrap) return;
        const svg = wrap.querySelector(".partner-chart-svg");
        const crosshair = wrap.querySelector(".partner-chart-crosshair");
        const point = wrap.querySelector(".partner-chart-point");
        const tooltip = wrap.querySelector(".partner-chart-tooltip");

        function updateChart(event) {
            const rect = wrap.getBoundingClientRect();
            const fraction = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
            const index = Math.round(fraction * (partner.supply.length - 1));
            const x = 15 + index * 42;
            const y = 76 - (partner.supply[index] / 100) * 62;
            crosshair.setAttribute("x1", String(x));
            crosshair.setAttribute("x2", String(x));
            point.setAttribute("cx", String(x));
            point.setAttribute("cy", String(y));
            tooltip.textContent = months[index] + " · " + partner.supply[index] + " cases";
            tooltip.style.left = Math.max(8, Math.min(rect.width - 92, fraction * rect.width)) + "px";
            wrap.classList.add("is-hovering");
        }

        wrap.addEventListener("pointermove", updateChart);
        wrap.addEventListener("pointerleave", function () {
            wrap.classList.remove("is-hovering");
        });
        wrap.addEventListener("click", function (event) {
            event.stopPropagation();
            updateChart(event);
        });
        if (svg) svg.setAttribute("aria-label", partner.name + " monthly supply volumes");
    }

    slots.forEach(function (slot, index) {
        const partner = partners[slot.dataset.partnerId];
        const front = slot.querySelector(".partner-face--front");
        const back = slot.querySelector(".partner-face--back");
        const flipper = slot.querySelector(".partner-card-flipper");
        if (!partner || !front || !back || !flipper) return;

        back.innerHTML = dashboardMarkup(partner, index);
        back.setAttribute("role", "group");
        back.setAttribute("aria-label", partner.name + " analytics dashboard");
        setFaceInteractive(back, false);
        setFaceInteractive(front, true);
        bindMap(slot);
        bindChart(slot, partner);

        front.addEventListener("click", function () {
            setFlipped(slot, true, true);
        });
        front.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setFlipped(slot, true, true);
            }
        });
        back.querySelectorAll(".partner-widget").forEach(function (widget) {
            widget.addEventListener("click", function (event) {
                event.stopPropagation();
            });
        });
        back.addEventListener("click", function (event) {
            if (!event.target.closest(".partner-widget, .partner-back-close")) {
                setFlipped(slot, false, true);
            }
        });

        const closeButton = back.querySelector(".partner-back-close");
        closeButton.addEventListener("click", function (event) {
            event.stopPropagation();
            setFlipped(slot, false, true);
        });

        const shelfButton = back.querySelector(".partner-widget--shelf");
        shelfButton.addEventListener("click", function (event) {
            event.stopPropagation();
            openLightbox(partner, shelfButton);
        });

        if (canTilt) {
            const tilt = slot.querySelector(".partner-card-tilt");
            const glare = slot.querySelector(".partner-glare");
            const scene = slot.querySelector(".partner-card-scene");
            scene.addEventListener("pointermove", function (event) {
                if (slot.classList.contains("is-flipped")) return;
                const rect = scene.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;
                const rotateX = (0.5 - y) * 12;
                const rotateY = (x - 0.5) * 12;
                tilt.style.setProperty("--tilt-rx", rotateX.toFixed(2) + "deg");
                tilt.style.setProperty("--tilt-ry", rotateY.toFixed(2) + "deg");
                if (glare) {
                    glare.style.setProperty("--glare-x", (x * 100).toFixed(1) + "%");
                    glare.style.setProperty("--glare-y", (y * 100).toFixed(1) + "%");
                }
            });
            scene.addEventListener("pointerleave", function () {
                resetTilt(slot);
            });
        }
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target.closest("[data-lightbox-close]")) closeLightbox(true);
    });
    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("is-open")) return;
        if (event.key === "Escape") {
            event.preventDefault();
            closeLightbox(true);
            return;
        }
        if (event.key === "Tab") {
            const focusable = Array.from(lightboxDialog.querySelectorAll(
                'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
            )).filter(function (element) { return !element.hasAttribute("hidden"); });
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    function updateParallax() {
        const rect = section.getBoundingClientRect();
        const background = document.getElementById("partnersParallaxBg");
        if (!background) return;
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const offset = (progress - 0.5) * -36;
        background.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0) scale(1.08)";
    }

    if (!reducedMotion) {
        let parallaxFrame = 0;
        window.addEventListener("scroll", function () {
            if (parallaxFrame) return;
            parallaxFrame = requestAnimationFrame(function () {
                parallaxFrame = 0;
                updateParallax();
            });
        }, { passive: true });
        updateParallax();
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        slots.forEach(function (slot, index) {
            observer.observe(slot);
            slot.style.transitionDelay = Math.min(index * 90, 270) + "ms";
        });
    } else {
        slots.forEach(function (slot) { slot.classList.add("is-visible"); });
    }
});