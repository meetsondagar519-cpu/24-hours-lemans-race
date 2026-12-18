/* =====================================
   LOADER (FAST, NON-BLOCKING)
===================================== */

const hideLoader = () => {
    const loader = document.getElementById("loader");
    if (!loader || loader.classList.contains("is-hidden")) return;
    loader.classList.add("is-hidden");
    loader.style.opacity = "0";
    loader.style.visibility = "hidden";
    loader.style.pointerEvents = "none";
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        setTimeout(hideLoader, 250);
    });
} else {
    setTimeout(hideLoader, 150);
}

// Hard fallback so slow external CDNs or video never trap the user
setTimeout(hideLoader, 900);


/* =====================================
   NAVBAR SCROLL EFFECT
===================================== */

const navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 100) {
            navbar.style.background = "rgba(0,0,0,0.9)";
            navbar.style.padding = "15px 8%";
        } else {
            navbar.style.background = "rgba(0,0,0,0.35)";
            navbar.style.padding = "20px 8%";
        }
    }, { passive: true });
}


/* =====================================
   COUNTDOWN TIMER
===================================== */

/*
   Change this date every year
   Example: June 13, 2027
*/

const raceDate = new Date("June 13, 2027 16:00:00").getTime();

const countdown = setInterval(() => {

    const now = new Date().getTime();

    const distance = raceDate - now;

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        /
        1000
    );

    document.getElementById("days").innerHTML =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerHTML =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerHTML =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerHTML =
        String(seconds).padStart(2, "0");

    if(distance < 0){

        clearInterval(countdown);

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

    }

}, 1000);


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const revealElements = document.querySelectorAll(
    ".history-preview, .car-card, .stat, .gallery-grid img, .newsletter"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => {
        element.style.opacity = "0";
        element.style.transform = "translateY(28px)";
        element.style.transition = "opacity 0.55s ease, transform 0.55s ease";
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
    });
}


/* =====================================
   HYPERCAR CARD CLICK
===================================== */

const cards = document.querySelectorAll(".car-card");

cards.forEach((card) => {

    card.addEventListener("click", () => {

        const team =
            card.querySelector("h3").textContent;

        alert(
            team +
            " Hypercar page coming soon!"
        );

    });

});


/* =====================================
   NEWSLETTER FORM
===================================== */

const form = document.querySelector(".newsletter form");

if(form){

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        alert(
            "Thank you for joining the Le Mans community!"
        );

        form.reset();

    });

}


/* =====================================
   PARALLAX HERO EFFECT
===================================== */

const heroVideo = document.querySelector(".hero video");
if (heroVideo) {
    window.addEventListener("scroll", () => {
        const value = window.scrollY;
        heroVideo.style.transform = `translateY(${value * 0.15}px)`;
    }, { passive: true });
}


/* =====================================
   CONSOLE MESSAGE
===================================== */

console.log(
`
🏁 24 HOURS OF LE MANS
Premium Internship Project

Built with HTML, CSS & JavaScript
`
);