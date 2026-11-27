
document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. GET WEBSITE ELEMENTS
    ===================================== */

    const sections = Array.from(
        document.querySelectorAll(
            "main > section.resume-section"
        )
    );

    const navLinks = Array.from(
        document.querySelectorAll(
            "#sideNav .nav-link"
        )
    );

    const projectCards = Array.from(
        document.querySelectorAll(
            ".project-card"
        )
    );

    const mobileMenu = document.getElementById(
        "navbarResponsive"
    );

    const sideNav = document.getElementById(
        "sideNav"
    );


    /* =====================================
       2. ACTIVE SECTION
    ===================================== */

    function activateSection(section) {

        if (!section) return;

        // Make the current section bright.

        sections.forEach(item => {

            item.classList.toggle(
                "is-active",
                item === section
            );

        });


        // Highlight the corresponding sidebar link.

        navLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") ===
                "#" + section.id;

            link.classList.toggle(
                "active",
                isActive
            );

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute(
                    "aria-current"
                );

            }

        });

    }


    /* =====================================
       3. DETECT VISIBLE SECTION
    ===================================== */

    function updateActiveSection() {

        let activeSection = null;
        let largestVisibleArea = 0;

        const mobileView = window.innerWidth < 992;

        const viewportTop = mobileView && sideNav
            ? sideNav.getBoundingClientRect().bottom
            : 0;

        const viewportBottom = window.innerHeight;


        sections.forEach(section => {

            const rect =
                section.getBoundingClientRect();

            const visibleArea = Math.max(

                0,

                Math.min(
                    rect.bottom,
                    viewportBottom
                ) -

                Math.max(
                    rect.top,
                    viewportTop
                )

            );


            if (visibleArea > largestVisibleArea) {

                largestVisibleArea = visibleArea;

                activeSection = section;

            }

        });


        // Ensure Contact is active at the end.

        const reachedBottom =

            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5;


        if (reachedBottom && sections.length > 0) {

            activeSection =
                sections[sections.length - 1];

        }


        activateSection(activeSection);

    }


    /* =====================================
       4. SMOOTH SCROLL DETECTION
    ===================================== */

    let scheduled = false;

    function scheduleUpdate() {

        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {

            updateActiveSection();

            scheduled = false;

        });

    }


    window.addEventListener(

        "scroll",

        scheduleUpdate,

        { passive: true }

    );


    window.addEventListener(

        "resize",

        scheduleUpdate

    );


    /* =====================================
       5. SIDEBAR CLICK
    ===================================== */

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            const targetId =
                link.getAttribute("href").slice(1);

            const targetSection =
                document.getElementById(targetId);


            activateSection(targetSection);


            // Close mobile navigation after selection.

            if (

                mobileMenu &&
                mobileMenu.classList.contains("show") &&
                typeof bootstrap !== "undefined"

            ) {

                bootstrap.Collapse

                    .getOrCreateInstance(mobileMenu)

                    .hide();

            }

        });

    });


    /* =====================================
       6. PROJECT CARD SELECTION
    ===================================== */

    function selectProject(selectedCard) {

        projectCards.forEach(card => {

            card.classList.toggle(

                "is-selected",

                card === selectedCard

            );

        });

    }


    projectCards.forEach(card => {

        card.addEventListener("click", () => {

            selectProject(card);

        });


        card.addEventListener("focusin", () => {

            selectProject(card);

        });


        card.addEventListener("keydown", event => {

            if (

                event.target === card &&

                (
                    event.key === "Enter" ||
                    event.key === " "
                )

            ) {

                event.preventDefault();

                selectProject(card);

            }

        });

    });


    /* =====================================
       7. AUTOMATIC PROJECT LOGO LOADING
    ===================================== */

    const projectLogos = document.querySelectorAll(
        ".project-logo"
    );


    projectLogos.forEach(logo => {

        const visual = logo.closest(
            ".project-visual"
        );

        const fallbackSymbol = visual.querySelector(
            ".project-symbol"
        );


        function showLogo() {

            logo.hidden = false;

            if (fallbackSymbol) {

                fallbackSymbol.hidden = true;

            }

        }


        function showFallback() {

            logo.hidden = true;

            if (fallbackSymbol) {

                fallbackSymbol.hidden = false;

            }

        }


        logo.addEventListener(

            "load",

            showLogo

        );


        logo.addEventListener(

            "error",

            showFallback

        );


        if (logo.complete) {

            if (logo.naturalWidth > 0) {

                showLogo();

            } else {

                showFallback();

            }

        }

    });


    /* =====================================
       8. INITIALIZE WEBSITE
    ===================================== */

    updateActiveSection();

    document.body.classList.add(
        "scroll-ready"
    );

    window.addEventListener(
        "load",
        scheduleUpdate
    );

});
/* Open project when clicking anywhere on the card */

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("click", event => {

        if (event.target.closest("a")) {
            return;
        }

        const link = card.querySelector("a[href]");

        if (link) {
            window.location.href = link.href;
        }

    });

});
