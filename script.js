/* =================================
   CSPU - SCRIPT.JS
   Cyber Security Programming Union
================================= */

// 1. WEBSITE LOADED
document.addEventListener("DOMContentLoaded", () => {

    console.log("CSPU Website Loaded Successfully!");

    // 2. DYNAMIC COPYRIGHT YEAR
    const footer = document.querySelector("footer");

    if (footer) {
        const copyright = footer.querySelector("p:last-child");

        if (copyright) {
            copyright.textContent =
                `© ${new Date().getFullYear()} CSPU. All Rights Reserved.`;
        }
    }

    // 3. SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function(event) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });

    });

    // 4. CARD REVEAL ANIMATION
    const cards = document.querySelectorAll(".card");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.15
        });

        cards.forEach(card => {
            card.classList.add("reveal");
            observer.observe(card);
        });

    }

    // 5. ACTIVE NAVIGATION
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("nav a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });

    });

    // 6. WELCOME MESSAGE
    console.log(`
    ============================
       CSPU TECHNOLOGY HUB
       Learn. Build. Innovate.
    ============================
    `);

});
