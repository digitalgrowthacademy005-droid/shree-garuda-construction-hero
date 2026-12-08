/* ==========================================
   SHREE GARUDA CONSTRUCTION
   MOBILE NAVIGATION JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.querySelector(".menu-toggle");

    const mobileMenu = document.querySelector("#mobile-menu");

    const mobileLinks = document.querySelectorAll(".mobile-nav-link");

    const desktopLinks = document.querySelectorAll(".nav-link");


    if (!menuToggle || !mobileMenu) {
        return;
    }


    /* OPEN MENU */

    function openMenu() {

        mobileMenu.hidden = false;

        menuToggle.setAttribute("aria-expanded", "true");

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

    }


    /* CLOSE MENU */

    function closeMenu() {

        mobileMenu.hidden = true;

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }


    /* MENU BUTTON CLICK */

    menuToggle.addEventListener("click", function () {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        if (isOpen) {

            closeMenu();

        } else {

            openMenu();

        }

    });


    /* UPDATE ACTIVE NAVIGATION */

    function updateActiveLink(target) {

        document.querySelectorAll(
            ".nav-link, .mobile-nav-link"
        ).forEach(function (link) {

            const isActive =
                link.getAttribute("href") === target;

            link.classList.toggle("is-active", isActive);

            if (isActive) {

                link.setAttribute("aria-current", "page");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    /* MOBILE NAVIGATION CLICK */

    mobileLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const target = link.getAttribute("href");

            updateActiveLink(target);

            closeMenu();

        });

    });


    /* DESKTOP NAVIGATION CLICK */

    desktopLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const target = link.getAttribute("href");

            updateActiveLink(target);

        });

    });


    /* CLOSE MENU USING ESCAPE KEY */

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            !mobileMenu.hidden
        ) {

            closeMenu();

            menuToggle.focus();

        }

    });


    /* CLOSE MENU WHEN CLICKING OUTSIDE */

    document.addEventListener("click", function (event) {

        const clickedInsideMenu =
            mobileMenu.contains(event.target);

        const clickedToggle =
            menuToggle.contains(event.target);

        if (
            !mobileMenu.hidden &&
            !clickedInsideMenu &&
            !clickedToggle
        ) {

            closeMenu();

        }

    });


    /* RESET MENU WHEN RETURNING TO DESKTOP */

    window.addEventListener("resize", function () {

        if (
            window.innerWidth > 1199 &&
            !mobileMenu.hidden
        ) {

            closeMenu();

        }

    });

});






















/* ==========================================
   SHREE GARUDA CONSTRUCTION
   EDITORIAL HERO JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".sg-editorial-hero");

    if (!hero) return;

    const revealElements = hero.querySelectorAll("[data-reveal]");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* SHOW EVERYTHING WHEN ANIMATION IS DISABLED */

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

        return;

    }


    /* ENABLE REVEAL ANIMATION */

    hero.classList.add("sg-eh-animations-ready");


    revealElements.forEach((element, index) => {

        element.style.transitionDelay = `${index * 130}ms`;

    });


    /* INTERSECTION OBSERVER */

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }
    );


    revealElements.forEach(element => {
        observer.observe(element);
    });


    /* ======================================
       SERVICE LINK HOVER FEEDBACK
    ====================================== */

    const serviceLinks = hero.querySelectorAll(".sg-eh-service");

    serviceLinks.forEach(link => {

        link.addEventListener("mouseenter", () => {
            link.classList.add("is-hovered");
        });

        link.addEventListener("mouseleave", () => {
            link.classList.remove("is-hovered");
        });

    });

});
















/* ==================================================
   SHREE GARUDA CONSTRUCTION
   HIGHLIGHTS COUNTER ANIMATION
================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const section = document.querySelector(".gh-highlights");

    if (!section) return;


    const revealItems = section.querySelectorAll("[data-reveal]");

    const counters = section.querySelectorAll("[data-count-up]");


    /* ==============================================
       COUNTER FINAL VALUE
    ============================================== */

    function getFinalText(counter) {

        const target = Number(counter.dataset.countUp);

        const prefix = counter.dataset.prefix || "";

        const suffix = counter.dataset.suffix || "";

        return (
            prefix +
            target.toLocaleString("en-IN") +
            suffix
        );

    }


    /* ==============================================
       SHOW FINAL NUMBERS
       USED FOR ACCESSIBILITY / REDUCED MOTION
    ============================================== */

    function showFinalNumbers() {

        counters.forEach(counter => {

            counter.textContent = getFinalText(counter);

        });

    }


    /* ==============================================
       REDUCED MOTION CHECK
    ============================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealItems.forEach(item => {
            item.classList.add("is-visible");
        });

        showFinalNumbers();

        return;

    }


    /* ==============================================
       ENABLE REVEAL EFFECT
    ============================================== */

    section.classList.add("gh-js-enabled");


    revealItems.forEach((item, index) => {

        item.classList.add("gh-reveal");

        item.style.setProperty(
            "--gh-delay",
            `${index * 110}ms`
        );

    });


    /* ==============================================
       INITIALISE COUNTERS
    ============================================== */

    counters.forEach(counter => {

        const suffix = counter.dataset.suffix || "";

        const prefix = counter.dataset.prefix || "";

        counter.textContent = `${prefix}0${suffix}`;

    });


    /* ==============================================
       COUNT-UP ANIMATION
    ============================================== */

    function animateCounter(counter, delay = 0) {

        if (counter.dataset.animated === "true") return;

        counter.dataset.animated = "true";

        const target = Number(counter.dataset.countUp);

        const prefix = counter.dataset.prefix || "";

        const suffix = counter.dataset.suffix || "";

        const duration = Number(
            counter.dataset.duration || 1800
        );

        const startTime = performance.now() + delay;


        /* INVALID NUMBER PROTECTION */

        if (!Number.isFinite(target) || target < 0) {

            counter.textContent = getFinalText(counter);

            return;

        }


        /* FORMAT NUMBER */

        function formatNumber(value) {

            return Math.round(value).toLocaleString("en-IN");

        }


        /* ANIMATION FRAME */

        function updateCounter(currentTime) {

            if (currentTime < startTime) {

                requestAnimationFrame(updateCounter);

                return;

            }


            const elapsed = currentTime - startTime;

            const progress = Math.min(
                elapsed / duration,
                1
            );


            /* EASE OUT QUART */

            const easedProgress =
                1 - Math.pow(1 - progress, 4);


            const currentValue =
                target * easedProgress;


            counter.textContent =
                prefix +
                formatNumber(currentValue) +
                suffix;


            /* FINAL REVEAL */

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent = getFinalText(counter);

                counter.setAttribute(
                    "aria-label",
                    getFinalText(counter)
                );

                counter.classList.add("count-complete");

            }

        }


        requestAnimationFrame(updateCounter);

    }


    /* ==============================================
       SCROLL REVEAL OBSERVER
    ============================================== */

    const observer = new IntersectionObserver(

        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;


                const element = entry.target;


                /* REVEAL CARD */

                element.classList.add("is-visible");


                /* START COUNTER INSIDE CARD */

                const counter = element.querySelector(
                    "[data-count-up]"
                );

                if (counter) {

                    const cardIndex = Array.from(
                        section.querySelectorAll(".gh-card")
                    ).indexOf(element);

                    animateCounter(
                        counter,
                        Math.max(cardIndex, 0) * 120
                    );

                }


                /* OBSERVE ONLY ONCE */

                observerInstance.unobserve(element);

            });

        },

        {
            threshold: 0.18,

            rootMargin: "0px 0px -35px 0px"

        }

    );


    /* OBSERVE HEADING AND CARDS */

    revealItems.forEach(element => {

        observer.observe(element);

    });


});
























/* ==========================================================
   SHREE GARUDA CONSTRUCTION
   INTRODUCTION SECTION SCROLL ANIMATION
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".sgi-introduction");

    if (!section) return;

    const revealElements = section.querySelectorAll(
        "[data-sgi-reveal]"
    );


    /* ACCESSIBILITY */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* SHOW CONTENT IMMEDIATELY IF NEEDED */

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach(function (element) {

            element.classList.add("is-visible");

        });

        return;

    }


    /* ENABLE ANIMATION */

    section.classList.add("sgi-has-js");


    /* STAGGERED REVEAL */

    revealElements.forEach(function (element, index) {

        element.style.transitionDelay =
            `${index * 160}ms`;

    });


    /* OBSERVE ELEMENTS */

    const observer = new IntersectionObserver(

        function (entries, observerInstance) {

            entries.forEach(function (entry) {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                observerInstance.unobserve(entry.target);

            });

        },

        {
            threshold: 0.08,

            rootMargin: "0px 0px -25px 0px"
        }

    );


    /* OBSERVE INTRO CONTENT AND SERVICES */

    revealElements.forEach(function (element) {

        observer.observe(element);

    });


    /* ACCESSIBLE SERVICE LINK FEEDBACK */

    const serviceLinks = section.querySelectorAll(
        ".sgi-service-item"
    );

    serviceLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const target = link.getAttribute("href");

            if (target && target.startsWith("#")) {

                const destination = document.querySelector(target);

                if (destination) {
                    destination.setAttribute("tabindex", "-1");
                }

            }

        });

    });

});





























/* =====================================================
   SHREE GARUDA CONSTRUCTION
   FEATURED SERVICES ANIMATIONS
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(
        ".gs-featured-services"
    );

    if (!section) return;

    const revealItems = section.querySelectorAll(
        "[data-gs-reveal]"
    );

    const cards = section.querySelectorAll(
        ".gs-service-card"
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* SHOW CONTENT IMMEDIATELY WHEN NEEDED */

    if (
        reduceMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealItems.forEach(function (item) {

            item.classList.add("is-visible");

        });

        return;

    }


    /* ENABLE SCROLL REVEAL */

    section.classList.add("gs-fs-js");


    /* STAGGERED CARD TRANSITIONS */

    cards.forEach(function (card, index) {

        const cardDelay = (index % 3) * 100;

        card.style.setProperty(
            "--gs-card-delay",
            `${cardDelay}ms`
        );

    });


    /* INTERSECTION OBSERVER */

    const observer = new IntersectionObserver(

        function (entries, observerInstance) {

            entries.forEach(function (entry) {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                observerInstance.unobserve(entry.target);

            });

        },

        {
            threshold: 0.12,

            rootMargin: "0px 0px -35px 0px"
        }

    );


    /* OBSERVE HEADING AND ALL SERVICE CARDS */

    revealItems.forEach(function (item) {

        observer.observe(item);

    });

});





























/* =====================================================
   SHREE GARUDA CONSTRUCTION
   PROJECT PORTFOLIO FILTER SYSTEM
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".sgp-projects");

    if (!section) return;


    /* ELEMENTS */

    const cards = Array.from(
        section.querySelectorAll("[data-project-card]")
    );

    const statusButtons = section.querySelectorAll(
        "[data-project-status]"
    );

    const categoryButtons = section.querySelectorAll(
        "[data-project-category]"
    );

    const countNumber = section.querySelector(
        ".sgp-count-number"
    );

    const emptyState = section.querySelector(
        ".sgp-empty-state"
    );

    const resetButton = section.querySelector(
        ".sgp-reset-btn"
    );


    /* CURRENT FILTERS */

    let activeStatus = "all";

    let activeCategory = "all";


    /* =================================================
       ACCESSIBILITY
    ================================================= */

    function updateButtons(buttons, attribute, activeValue) {

        buttons.forEach(function (button) {

            const selected =
                button.getAttribute(attribute) === activeValue;

            button.classList.toggle("active", selected);

            button.setAttribute(
                "aria-pressed",
                selected ? "true" : "false"
            );

        });

    }


    /* =================================================
       FILTER PROJECT CARDS
    ================================================= */

    function filterProjects() {

        let visibleCount = 0;


        cards.forEach(function (card) {

            const category = card.dataset.category;

            const status = card.dataset.status;

            const featured = card.dataset.featured === "true";


            /* CATEGORY MATCH */

            const categoryMatch =
                activeCategory === "all" ||
                category === activeCategory;


            /* STATUS MATCH */

            let statusMatch = true;

            if (activeStatus === "featured") {

                statusMatch = featured;

            } else if (
                activeStatus === "completed" ||
                activeStatus === "ongoing"
            ) {

                statusMatch = status === activeStatus;

            }


            /* FINAL VISIBILITY */

            const shouldShow =
                categoryMatch && statusMatch;


            if (shouldShow) {

                card.hidden = false;

                visibleCount++;

                /* FILTER ANIMATION */

                card.classList.add("is-visible");

                card.classList.remove("sgp-filter-enter");

                void card.offsetWidth;

                card.classList.add("sgp-filter-enter");

                card.addEventListener(
                    "animationend",
                    function () {
                        card.classList.remove("sgp-filter-enter");
                    },
                    { once: true }
                );

            } else {

                card.hidden = true;

                card.classList.remove("sgp-filter-enter");

            }

        });


        /* UPDATE COUNTER */

        if (countNumber) {

            countNumber.textContent = visibleCount;

        }


        /* EMPTY STATE */

        if (emptyState) {

            emptyState.hidden = visibleCount !== 0;

        }


        /* UPDATE BUTTON STATES */

        updateButtons(
            statusButtons,
            "data-project-status",
            activeStatus
        );

        updateButtons(
            categoryButtons,
            "data-project-category",
            activeCategory
        );

    }


    /* =================================================
       STATUS FILTER BUTTONS

       ALL / FEATURED / COMPLETED / ONGOING
    ================================================= */

    statusButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            activeStatus =
                button.dataset.projectStatus;


            /* ALL PROJECTS RESETS BOTH FILTERS */

            if (activeStatus === "all") {

                activeCategory = "all";

            }


            filterProjects();

        });

    });


    /* =================================================
       CATEGORY FILTER BUTTONS

       RESIDENTIAL / COMMERCIAL / APARTMENT ETC.
    ================================================= */

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            activeCategory =
                button.dataset.projectCategory;

            filterProjects();

        });

    });


    /* =================================================
       RESET BUTTON
    ================================================= */

    if (resetButton) {

        resetButton.addEventListener("click", function () {

            activeStatus = "all";

            activeCategory = "all";

            filterProjects();

        });

    }


    /* =================================================
       SCROLL REVEAL ANIMATION
    ================================================= */

    const revealElements = section.querySelectorAll(
        "[data-sgp-reveal]"
    );


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach(function (element) {

            element.classList.add("is-visible");

        });

    } else {

        section.classList.add("sgp-has-js");


        const observer = new IntersectionObserver(

            function (entries, observerInstance) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("is-visible");

                    observerInstance.unobserve(entry.target);

                });

            },

            {
                threshold: 0.1,

                rootMargin: "0px 0px -30px 0px"

            }

        );


        revealElements.forEach(function (element, index) {

            element.style.setProperty(
                "--sgp-delay",
                `${(index % 3) * 120}ms`
            );

            observer.observe(element);

        });

    }


    /* INITIAL DISPLAY */

    filterProjects();

});

























/* ==========================================================
   SHREE GARUDA CONSTRUCTION
   FOOTER JAVASCRIPT
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const footer = document.querySelector(".sgf-footer");

    if (!footer) return;


    /* ==========================================
       AUTOMATIC COPYRIGHT YEAR
    ========================================== */

    const yearElement = footer.querySelector("#sgf-year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    /* ==========================================
       SCROLL REVEAL
    ========================================== */

    const revealElements = footer.querySelectorAll(
        ".sgf-reveal"
    );


    /* REDUCED MOTION SUPPORT */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* SHOW WITHOUT ANIMATION WHEN REQUIRED */

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach(function (element) {

            element.classList.add("is-visible");

        });

        return;

    }


    /* ENABLE FOOTER REVEAL */

    footer.classList.add("sgf-has-js");


    /* STAGGERED REVEAL */

    revealElements.forEach(function (element, index) {

        element.style.transitionDelay =
            `${index * 100}ms`;

    });


    /* OBSERVE FOOTER CONTENT */

    const observer = new IntersectionObserver(

        function (entries, observerInstance) {

            entries.forEach(function (entry) {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                observerInstance.unobserve(entry.target);

            });

        },

        {
            threshold: 0.08,

            rootMargin: "0px 0px -25px 0px"

        }

    );


    revealElements.forEach(function (element) {

        observer.observe(element);

    });

});
