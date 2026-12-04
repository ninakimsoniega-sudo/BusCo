
/* =========================================================
   GOOGLE DOCS BUSINESS HANDBOOK
   FINAL JAVASCRIPT
   Navigation | Animations | Footer Year | Image Handling
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. AUTOMATIC FOOTER YEAR
    // ==========================================

    const currentYear = new Date().getFullYear();

    document.querySelectorAll("[data-year]").forEach((element) => {
        element.textContent = currentYear;
    });


    // ==========================================
    // 2. ACTIVE NAVIGATION LINK
    // ==========================================

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {
        const linkPage = link.getAttribute("href");

        if (!linkPage) return;

        const cleanLink = linkPage.split("#")[0];

        if (cleanLink === currentPage ||
            (currentPage === "" && cleanLink === "index.html")) {
            link.classList.add("active");
        }
    });


    // ==========================================
    // 3. SMOOTH INTERNAL NAVIGATION
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                history.replaceState(null, "", targetId);
            }
        });
    });


    // ==========================================
    // 4. SCROLL REVEAL ANIMATIONS
    // ==========================================

    const revealElements = document.querySelectorAll(
        ".objective-card, " +
        ".topic-card, " +
        ".content-card, " +
        ".workflow-card, " +
        ".tutorial-card, " +
        ".application-card, " +
        ".example-card, " +
        ".resource-card, " +
        ".safety-card"
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach((element) => {
            element.classList.add("revealed");
        });

    }


    // ==========================================
    // 5. IMAGE LOADING
    // ==========================================

    const images = document.querySelectorAll("img");

    images.forEach((image) => {

        if (!image.classList.contains("hero-image")) {
            image.loading = "lazy";
        }

        image.addEventListener("error", () => {
            image.classList.add("image-error");
        });

    });


    // ==========================================
    // 6. EXTERNAL LINK SAFETY
    // ==========================================

    document.querySelectorAll('a[target="_blank"]').forEach((link) => {
        link.setAttribute("rel", "noopener noreferrer");
    });


    // ==========================================
    // 7. PAGE READY MESSAGE
    // ==========================================

    console.log(
        "Google Docs Business Handbook loaded successfully."
    );

});
