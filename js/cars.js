/*
==================================================
24 HOURS OF LE MANS
Cars Page
Part 1/3
==================================================
*/

// =====================================
// LOCAL STORAGE
// =====================================    

const FAVORITES_KEY = "lemans_favorites";

// =====================================
// GET FAVORITES
// =====================================

function getFavorites() {

    return JSON.parse(

        localStorage.getItem(FAVORITES_KEY)

    ) || [];

}

// =====================================
// SAVE FAVORITES
// =====================================

function saveFavorites(favorites) {

    localStorage.setItem(

        FAVORITES_KEY,

        JSON.stringify(favorites)

    );

}

// =====================================
// CHECK FAVORITE
// =====================================

function isFavorite(id) {

    return getFavorites().some(

        item => item.id === id

    );

}

// =====================================
// TOGGLE FAVORITE
// =====================================

function toggleFavorite(item) {

    let favorites = getFavorites();

    const index = favorites.findIndex(

        favorite => favorite.id === item.id

    );

    if (index === -1) {

        favorites.push(item);

        Swal.fire({

            icon: "success",

            title: "Added to Favorites",

            text: item.title,

            timer: 1200,

            showConfirmButton: false

        });

    }

    else {

        favorites.splice(index, 1);

        Swal.fire({

            icon: "info",

            title: "Removed from Favorites",

            text: item.title,

            timer: 1200,

            showConfirmButton: false

        });

    }

    saveFavorites(favorites);

    updateFavoriteIcons();

}

// =====================================
// UPDATE HEART ICONS
// =====================================

function updateFavoriteIcons() {

    document

        .querySelectorAll(".favorite-btn")

        .forEach(button => {

            const onclickText =

                button.getAttribute("onclick");

            if (!onclickText) return;

            const match =

                onclickText.match(

                    /id:'([^']+)'/

                );

            if (!match) return;

            const id = match[1];

            const icon =

                button.querySelector("i");

            if (!icon) return;

            if (isFavorite(id)) {

                icon.classList.remove(

                    "fa-regular"

                );

                icon.classList.add(

                    "fa-solid"

                );

            }

            else {

                icon.classList.remove(

                    "fa-solid"

                );

                icon.classList.add(

                    "fa-regular"

                );

            }

        });

}

// =====================================
// PAGE LOAD
// =====================================

window.addEventListener("load", () => {

    updateFavoriteIcons();

});

// =====================================
// NAVBAR SCROLL EFFECT
// =====================================

const navbar =

    document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background =

            "rgba(0,0,0,0.95)";

        navbar.style.boxShadow =

            "0 5px 25px rgba(255,0,0,0.15)";

    }

    else {

        navbar.style.background =

            "rgba(0,0,0,0.75)";

        navbar.style.boxShadow =

            "none";

    }

});
/*
==================================================
24 HOURS OF LE MANS
Cars Page
Part 2/3
==================================================
*/

// =====================================
// REVEAL ON SCROLL
// =====================================

const revealItems = document.querySelectorAll(

    ".intro, .car-card, .performance-card, .featured"

);

function revealElements() {

    revealItems.forEach((item) => {

        const itemTop =

            item.getBoundingClientRect().top;

        const windowHeight =

            window.innerHeight;

        if (itemTop < windowHeight - 120) {

            item.style.opacity = "1";

            item.style.transform =

                "translateY(0)";

        }

    });

}

revealItems.forEach((item) => {

    item.style.opacity = "0";

    item.style.transform =

        "translateY(50px)";

    item.style.transition =

        "all 0.8s ease";

});

window.addEventListener(

    "scroll",

    revealElements

);

revealElements();

// =====================================
// 3D CARD EFFECT
// =====================================

const cards =

    document.querySelectorAll(".car-card");

cards.forEach((card) => {


    card.addEventListener("mouseenter", () => {
        card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            translateY(-10px)
        `;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            translateY(0px)
        `;
    });

});

// =====================================
// PERFORMANCE COUNTER
// =====================================

const counters =

    document.querySelectorAll(

        ".performance-card h3"

    );

let started = false;

function startCounters() {

    if (started) return;

    const performanceSection =

        document.querySelector(".performance");

    const sectionTop =

        performanceSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100) {

        started = true;

        counters.forEach(counter => {

            let target =

                counter.innerText

                    .replace("+", "")

                    .replace("km/h", "");

            target = parseInt(target);

            if (isNaN(target)) return;

            let count = 0;

            const speed = target / 80;

            const updateCounter = () => {

                if (count < target) {

                    count += speed;

                    counter.innerText =

                        Math.floor(count);

                    requestAnimationFrame(

                        updateCounter

                    );

                }

                else {

                    counter.innerText = target;

                }

            };

            updateCounter();

        });

    }

}

window.addEventListener(

    "scroll",

    startCounters

);

startCounters();
/*
==================================================
24 HOURS OF LE MANS
Cars Page
Part 3/3
==================================================
*/

// =====================================
// CAR PAGE NAVIGATION
// =====================================

function openCar(car) {

    const pages = {

        ferrari: "ferrari.html",

        porsche: "porsche.html",

        toyota: "toyota.html",

        cadillac: "cadillac.html",

        peugeot: "peugeot.html",

        bmw: "bmw.html"

    };

    if (pages[car]) {

        window.location.href =

            pages[car];

    }

}

// =====================================
// HERO PARALLAX
// =====================================

const hero =

    document.querySelector(".cars-hero");

window.addEventListener("scroll", () => {

    if (!hero) return;

    const scroll =

        window.pageYOffset;

    hero.style.backgroundPositionY =

        scroll * 0.5 + "px";

});

// =====================================
// BUTTON RIPPLE EFFECT
// =====================================

const buttons =

    document.querySelectorAll("button");

buttons.forEach((button) => {

    button.addEventListener("click", (e) => {

        const circle =

            document.createElement("span");

        const diameter =

            Math.max(

                button.clientWidth,

                button.clientHeight

            );

        circle.style.width =

            circle.style.height =

            `${diameter}px`;

        circle.style.left =

            `${e.offsetX - diameter / 2}px`;

        circle.style.top =

            `${e.offsetY - diameter / 2}px`;

        circle.classList.add("ripple");

        const ripple =

            button.querySelector(".ripple");

        if (ripple) {

            ripple.remove();

        }

        button.appendChild(circle);

    });

});

// =====================================
// PAGE LOAD EFFECT
// =====================================

window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// =====================================
// REFRESH FAVORITE ICONS
// =====================================

document.addEventListener(

    "DOMContentLoaded",

    () => {

        updateFavoriteIcons();

    }

);

// =====================================
// STORAGE SYNC
// =====================================

window.addEventListener(

    "storage",

    () => {

        updateFavoriteIcons();

    }

);

// =====================================
// CONSOLE MESSAGE
// =====================================

console.log(`

🏁 LE MANS HYPERCARS

Ferrari 499P
Porsche 963
Toyota GR010
Cadillac V-Series.R
Peugeot 9X8
BMW M Hybrid V8

❤️ Favorites Enabled

Ready To Race.

`);

