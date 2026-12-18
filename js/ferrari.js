/* ======================================
   NAVBAR SCROLL EFFECT
====================================== */

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        navbar.style.background =
        "rgba(0,0,0,.95)";

        navbar.style.boxShadow =
        "0 8px 25px rgba(225,6,0,.18)";

    }else{

        navbar.style.background =
        "rgba(0,0,0,.82)";

        navbar.style.boxShadow =
        "none";

    }

});


/* ======================================
   SMOOTH SCROLL
====================================== */

document
.querySelectorAll('a[href^="#"]')

.forEach(anchor => {

    anchor.addEventListener(

        "click",

        function(e){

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

        }

    );

});


/* ======================================
   REVEAL ON SCROLL
====================================== */

const revealElements =

document.querySelectorAll(

".about,.specifications,.achievements,.gallery,.performance,.actions"

);

function revealSections(){

    revealElements.forEach(section=>{

        const top =

        section.getBoundingClientRect().top;

        if(top <

        window.innerHeight-120){

            section.classList.add("active");

        }

    });

}

revealElements.forEach(section=>{

    section.classList.add("reveal");

});

window.addEventListener(

"scroll",

revealSections

);

revealSections();


/* ======================================
   GALLERY IMAGE EFFECT
====================================== */

const galleryImages =

document.querySelectorAll(

".gallery-grid img"

);

galleryImages.forEach(img=>{

    img.addEventListener(

        "click",

        ()=>{

            window.open(

                img.src,

                "_blank"

            );

        }

    );

});


/* ======================================
   PERFORMANCE BAR ANIMATION
====================================== */

let progressStarted = false;

const progressSection =

document.querySelector(

".performance"

);

const progressBars =

document.querySelectorAll(

".progress-fill"

);
function animateProgressBars(){

    if(progressStarted) return;

    const top =

    progressSection.getBoundingClientRect().top;

    if(top < window.innerHeight - 120){

        progressStarted = true;

        document.querySelector(

            ".speed"

        ).style.width = "98%";

        document.querySelector(

            ".acceleration"

        ).style.width = "96%";

        document.querySelector(

            ".reliability"

        ).style.width = "94%";

        document.querySelector(

            ".hybrid"

        ).style.width = "97%";

    }

}

window.addEventListener(

    "scroll",

    animateProgressBars

);

animateProgressBars();


/* ======================================
   FAVORITE BUTTON
====================================== */

function toggleFavorite(car){

    let favorites =

    JSON.parse(

        localStorage.getItem(

            "lemans_favorites"

        )

    ) || [];

    const index = favorites.findIndex(

        item => item.id === car.id

    );

    const button =

    document.querySelector(

        ".favorite-btn"

    );

    const icon =

    button.querySelector("i");

    if(index === -1){

        favorites.push(car);

        icon.classList.remove(

            "fa-regular"

        );

        icon.classList.add(

            "fa-solid"

        );

    }else{

        favorites.splice(index,1);

        icon.classList.remove(

            "fa-solid"

        );

        icon.classList.add(

            "fa-regular"

        );

    }

    localStorage.setItem(

        "lemans_favorites",

        JSON.stringify(favorites)

    );

}
/* ======================================
   LOAD FAVORITE STATE
====================================== */

window.addEventListener("load", () => {

    const favorites =

    JSON.parse(

        localStorage.getItem(

            "lemans_favorites"

        )

    ) || [];

    const exists = favorites.find(

        item => item.id === "ferrari499p"

    );

    if(exists){

        const icon =

        document.querySelector(

            ".favorite-btn i"

        );

        if(icon){

            icon.classList.remove(

                "fa-regular"

            );

            icon.classList.add(

                "fa-solid"

            );

        }

    }

});


/* ======================================
   HERO PARALLAX EFFECT
====================================== */

const hero =

document.querySelector(".hero");

window.addEventListener("scroll", () => {

    const scroll =

    window.pageYOffset;

    hero.style.backgroundPositionY =

    scroll * 0.45 + "px";

});


/* ======================================
   IMAGE HOVER ZOOM
====================================== */

galleryImages.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transform =

        "scale(1.05)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform =

        "scale(1)";

    });

});


/* ======================================
   PAGE FADE-IN
====================================== */

window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});


/* ======================================
   CONSOLE MESSAGE
====================================== */

console.log(`

🏁 Ferrari 499P

━━━━━━━━━━━━━━━━━━━━━━━━━━

✔ Top Speed : 340 km/h
✔ Power     : 680 HP
✔ Hybrid AWD
✔ Le Mans Winner 2023
✔ Le Mans Winner 2024

━━━━━━━━━━━━━━━━━━━━━━━━━━

Ferrari Hypercar Ready 🚗

`);