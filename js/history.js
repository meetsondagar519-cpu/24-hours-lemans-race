/* =====================================
   NAVBAR SCROLL EFFECT
===================================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 100){

        navbar.style.background = "rgba(0,0,0,0.95)";
        navbar.style.backdropFilter = "blur(15px)";
        navbar.style.boxShadow = "0 5px 25px rgba(255,0,0,0.15)";

    }else{

        navbar.style.background = "rgba(0,0,0,0.6)";
        navbar.style.boxShadow = "none";

    }

});


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const revealElements = document.querySelectorAll(
    ".intro, .timeline-item, .brand-card, .quote"
);

function revealOnScroll(){

    revealElements.forEach((element) => {

        const elementTop =
            element.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;

        if(elementTop < windowHeight - 100){

            element.style.opacity = "1";
            element.style.transform =
                "translateY(0)";

        }

    });

}

revealElements.forEach((element) => {

    element.style.opacity = "0";
    element.style.transform =
        "translateY(60px)";

    element.style.transition =
        "all 0.8s ease";

});

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();


/* =====================================
   PARALLAX HERO EFFECT
===================================== */

const heroSection =
    document.querySelector(".history-hero");

window.addEventListener("scroll", () => {

    let scrollPosition =
        window.pageYOffset;

    heroSection.style.backgroundPositionY =
        scrollPosition * 0.5 + "px";

});


/* =====================================
   TIMELINE HOVER GLOW
===================================== */

const timelineCards =
    document.querySelectorAll(".content");

timelineCards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
            "0 0 35px rgba(255,0,0,0.4)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow = "none";

    });

});


/* =====================================
   BRAND CARD EFFECT
===================================== */

const brandCards =
    document.querySelectorAll(".brand-card");

brandCards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        card.style.transform =
            `perspective(1000px)
             rotateX(${(y - rect.height/2)/20}deg)
             rotateY(${-(x - rect.width/2)/20}deg)
             translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";

    });

});


/* =====================================
   COUNTER ANIMATION
===================================== */

function animateValue(element, start, end, duration){

    let startTime = null;

    function animation(currentTime){

        if(!startTime)
            startTime = currentTime;

        const progress =
            Math.min(
                (currentTime - startTime) / duration,
                1
            );

        element.textContent =
            Math.floor(
                progress * (end - start) + start
            );

        if(progress < 1){

            requestAnimationFrame(animation);

        }

    }

    requestAnimationFrame(animation);

}


/* =====================================
   OPTIONAL STATS SECTION
===================================== */

const stats =
    document.querySelectorAll(".counter");

stats.forEach((counter) => {

    const target =
        parseInt(
            counter.getAttribute("data-target")
        );

    animateValue(
        counter,
        0,
        target,
        2000
    );

});


/* =====================================
   SMOOTH SCROLL LINKS
===================================== */

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});


/* =====================================
   PAGE LOAD ANIMATION
===================================== */

window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});


/* =====================================
   CONSOLE MESSAGE
===================================== */

console.log(`
🏁 LE MANS HISTORY PAGE

1923 → Today

Premium Endurance Racing Experience
`);