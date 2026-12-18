/* =========================
   NAVBAR EFFECT
========================= */

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background =
        "rgba(0,0,0,0.95)";

    }else{

        navbar.style.background =
        "rgba(0,0,0,0.8)";
    }

});


/* =========================
   TRACK IMAGE EFFECT
========================= */

const trackImage =
document.querySelector(".track img");

trackImage.addEventListener("mousemove", () => {

    trackImage.style.transform =
    "scale(1.02)";

});

trackImage.addEventListener("mouseleave", () => {

    trackImage.style.transform =
    "scale(1)";
});


/* =========================
   PAGE LOAD
========================= */

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

console.log("Circuit Page Loaded 🏎️");