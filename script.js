/* =================================================
   DREAM EESHA REAL ESTATE
   JAVASCRIPT INTERACTIVITY & ANIMATION ENHANCEMENTS
================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       MOBILE NAVIGATION MENU TOGGLE
    ================================================= */
    const menuButton = document.getElementById("menuButton");
    const navbar = document.getElementById("navbar");
    const navLinks = navbar.querySelectorAll("a");

    if (menuButton && navbar) {
        menuButton.addEventListener("click", () => {
            navbar.classList.toggle("show");
            const icon = menuButton.querySelector("i");
            if (navbar.classList.contains("show")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navbar.classList.remove("show");
                const icon = menuButton.querySelector("i");
                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            });
        });
    }

    /* =================================================
       STICKY HEADER & BACK TO TOP BUTTON
    ================================================= */
    const header = document.getElementById("header");
    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        if (window.scrollY > 450) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

        updateActiveNavLink();
    });

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    /* =================================================
       INTERACTIVE SCROLL REVEAL ANIMATIONS
    ================================================= */
    const revealElements = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach((element, index) => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                // Add staggered animation delay for grid siblings
                if (!element.classList.contains("show")) {
                    element.style.transitionDelay = `${(index % 3) * 0.12}s`;
                    element.classList.add("show");
                }
            }
        });
    };

    revealOnScroll();
    window.addEventListener("scroll", revealOnScroll);

    /* =================================================
       ACTIVE NAVIGATION LINK HIGHLIGHTING
    ================================================= */
    const sections = document.querySelectorAll("section[id], footer[id]");

    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 220;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    /* =================================================
       ENQUIRY FORM SUBMISSION (UI FEEDBACK)
    ================================================= */
    const enquiryForm = document.getElementById("enquiryForm");
    const formSuccess = document.getElementById("formSuccess");

    if (enquiryForm && formSuccess) {
        enquiryForm.addEventListener("submit", (e) => {
            e.preventDefault();

            formSuccess.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your enquiry has been submitted successfully. Our team will reach out shortly.';
            formSuccess.style.display = "block";

            enquiryForm.reset();

            setTimeout(() => {
                formSuccess.style.display = "none";
            }, 6000);
        });
    }
});
