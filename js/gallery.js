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
   LIGHTBOX GALLERY
========================= */

const images =
document.querySelectorAll(".gallery-grid img");

const lightbox =
document.createElement("div");

lightbox.id = "lightbox";

document.body.appendChild(lightbox);

images.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.classList.add("active");

        const img =
        document.createElement("img");

        img.src = image.src;

        while(lightbox.firstChild){

            lightbox.removeChild(
                lightbox.firstChild
            );

        }

        lightbox.appendChild(img);

    });

});


lightbox.addEventListener("click", () => {

    lightbox.classList.remove("active");

});


/* =========================
   PAGE LOAD
========================= */

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

console.log("Gallery Page Loaded 📸");