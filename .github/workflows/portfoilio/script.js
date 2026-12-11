
/* =========================================
   NEXUS PORTFOLIO
   JAVASCRIPT FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");
    const progress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");

    // MOBILE NAVIGATION
    function closeMenu() {
        menuToggle.classList.remove("open");
        navLinks.classList.remove("open");
        document.body.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("open", isOpen);
        document.body.classList.toggle("menu-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    navItems.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // CLOSE MENU WITH ESCAPE
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // CLOSE MENU WHEN CLICKING OUTSIDE
    document.addEventListener("click", event => {
        if (
            navLinks.classList.contains("open") &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    // SCROLL EFFECTS
    function handleScroll() {
        const scrollTop =
            window.scrollY || document.documentElement.scrollTop;

        const pageHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const percentage = pageHeight > 0
            ? (scrollTop / pageHeight) * 100
            : 0;

        progress.style.width = percentage + "%";

        header.classList.toggle("scrolled", scrollTop > 40);
        backToTop.classList.toggle("show", scrollTop > 400);
    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();

    // BACK TO TOP
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // ACTIVE NAVIGATION
    const sections = document.querySelectorAll("main section[id]");

    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.id;

                navItems.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + currentId
                    );
                });
            }
        });
    }, {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // TYPING ANIMATION
    const typingText = document.getElementById("typingText");

    const roles = [
        "BSIT Student",
        "Web Developer",
        "Java Programmer",
        "Technology Enthusiast"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            typingText.textContent = "BSIT Student";
            return;
        }

        const currentRole = roles[roleIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingText.textContent =
            currentRole.substring(0, characterIndex);

        let speed = deleting ? 45 : 90;

        if (!deleting && characterIndex === currentRole.length) {
            deleting = true;
            speed = 1500;
        } else if (deleting && characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();

    // SCROLL REVEAL
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // PROJECT FILTERS
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {

            const filter = button.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            projectCards.forEach(card => {
                const category = card.dataset.category;

                const shouldShow =
                    filter === "all" || filter === category;

                card.classList.toggle("hidden", !shouldShow);
            });
        });
    });

    // EMAIL CONFIGURATION
    // CHANGE THIS TO YOUR REAL EMAIL ADDRESS
    const portfolioEmail = "your-email@example.com";

    const displayEmail = document.getElementById("displayEmail");
    const copyEmail = document.getElementById("copyEmail");

    displayEmail.textContent = portfolioEmail;

    ```javascript
// COPY EMAIL ADDRESS

const copyEmailBtn = document.getElementById("copyEmail");
const displayEmail = document.getElementById("displayEmail");
const copyMessage = document.getElementById("copyMessage");

if (copyEmailBtn && displayEmail && copyMessage) {
    copyEmailBtn.addEventListener("click", async () => {
        const email = displayEmail.textContent.trim();

        try {
            await navigator.clipboard.writeText(email);
            copyEmailBtn.textContent = "COPIED!";
            copyMessage.textContent = "Email address copied successfully!";

            setTimeout(() => {
                copyEmailBtn.textContent = "COPY";
                copyMessage.textContent = "";
            }, 2000);

        } catch (error) {
            copyMessage.textContent =
                "Copy unavailable. Please copy the email manually.";
        }
    });
}
```
    // FOOTER YEAR
    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

});

