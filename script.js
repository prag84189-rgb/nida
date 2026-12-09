
// ==========================
// MOBILE NAVBAR
// ==========================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("open");

    const icon = menuToggle.querySelector("i");

    if (navMenu.classList.contains("open")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


// CLOSE MENU AFTER CLICK

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        const icon = menuToggle.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


// ==========================
// SCROLL REVEAL ANIMATION
// ==========================

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

reveals.forEach(element => {
    revealObserver.observe(element);
});


// ==========================
// NUMBER COUNTER
// ==========================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            const duration = 1500;

            const startTime = performance.now();

            function updateCounter(currentTime) {

                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const easedProgress = 1 - Math.pow(1 - progress, 3);

                counter.textContent = Math.floor(
                    easedProgress * target
                );

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }

            }

            requestAnimationFrame(updateCounter);

            observer.unobserve(counter);

        }

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});


// ==========================
// NAVBAR ACTIVE LINK
// ==========================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("#navMenu a");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    "#" + entry.target.id
                ) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    threshold: 0.35
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


// ==========================
// FOOTER YEAR
// ==========================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==========================
// MOUSE GLOW EFFECT
// ==========================

document.addEventListener("mousemove", (event) => {

    const glow = document.querySelector(".background-glow");

    const x = event.clientX;
    const y = event.clientY;

    glow.style.background =
        `radial-gradient(circle, rgba(214,173,98,.25), transparent 70%)`;

    glow.style.left = (x - 225) + "px";
    glow.style.top = (y - 225) + "px";

});


// ==========================
// CERTIFICATE IMAGE PREVIEW
// ==========================

const certificateCards = document.querySelectorAll(
    ".certificate-image img"
);

const certificateModal = document.getElementById(
    "certificateModal"
);

const modalImage = document.getElementById("modalImage");

const modalClose = document.getElementById("modalClose");


// OPEN CERTIFICATE

certificateCards.forEach(image => {

    image.addEventListener("click", () => {

        certificateModal.classList.add("active");

        modalImage.src = image.src;

    });

});


// CLOSE BUTTON

modalClose.addEventListener("click", () => {

    certificateModal.classList.remove("active");

});


// CLOSE WHEN CLICKING OUTSIDE IMAGE

certificateModal.addEventListener("click", (event) => {

    if (event.target === certificateModal) {

        certificateModal.classList.remove("active");

    }

});


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        certificateModal.classList.remove("active");

    }

});
