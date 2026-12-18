/*
==================================================
24 HOURS OF LE MANS
Drivers Page
Part 1/2
==================================================
*/

// =====================================
// FAVORITES STORAGE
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

            const text =

                button.getAttribute("onclick");

            const match =

                text.match(/id:'([^']+)'/);

            if (!match) return;

            const id = match[1];

            const icon =

                button.querySelector("i");

            if (isFavorite(id)) {

                icon.classList.remove("fa-regular");

                icon.classList.add("fa-solid");

            }

            else {

                icon.classList.remove("fa-solid");

                icon.classList.add("fa-regular");

            }

        });

}
/*
==================================================
24 HOURS OF LE MANS
Drivers Page
Part 2/2
==================================================
*/

// =====================================
// NAVBAR SCROLL EFFECT
// =====================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background =

            "rgba(0,0,0,0.95)";

    }

    else {

        navbar.style.background =

            "rgba(0,0,0,0.8)";

    }

});

// =====================================
// DRIVER CARD ANIMATION
// =====================================

const cards =

    document.querySelectorAll(".driver-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =

            "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =

            "translateY(0px)";

    });

});

// =====================================
// PAGE LOAD
// =====================================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

    updateFavoriteIcons();

});

// =====================================
// STORAGE SYNC
// =====================================

window.addEventListener("storage", () => {

    updateFavoriteIcons();

});

// =====================================
// PAGE VISIBILITY
// =====================================

document.addEventListener(

    "visibilitychange",

    () => {

        if (!document.hidden) {

            updateFavoriteIcons();

        }

    }

);

// =====================================
// KEYBOARD SHORTCUT
// Ctrl + Shift + F
// =====================================

document.addEventListener(

    "keydown",

    (event) => {

        if (

            event.ctrlKey &&

            event.shiftKey &&

            event.key.toLowerCase() === "f"

        ) {

            event.preventDefault();

            updateFavoriteIcons();

            Swal.fire({

                toast: true,

                position: "top-end",

                icon: "success",

                title: "Favorites Refreshed",

                showConfirmButton: false,

                timer: 1200

            });

        }

    }

);

// =====================================
// CONSOLE MESSAGE
// =====================================

console.log(`

🏁 LE MANS DRIVERS

Antonio Fuoco
Kevin Estre
Sébastien Buemi
Alex Lynn

❤️ Favorites Enabled

Ready To Race.

`);

/* =====================================
   MODAL & REVIEW SYSTEM (Defensive)
===================================== */
document.addEventListener("DOMContentLoaded", () => {
    
    // Safely check if modal exists on this page to prevent errors
    const modal = document.getElementById("details-modal");
    if (!modal) return; // Exit script if modal isn't needed on this page

    const overlay = modal.querySelector(".modal-overlay");
    const closeBtn = modal.querySelector(".close-modal-btn");
    const reviewForm = document.getElementById("review-form");
    const reviewsList = document.getElementById("reviews-list");

    // Modal UI Elements
    const modalImg = document.getElementById("modal-image");
    const modalTitle = document.getElementById("modal-title");
    const modalStats = document.getElementById("modal-stats");
    const currentItemId = document.getElementById("current-item-id");

    // Function to render reviews from LocalStorage
    const renderReviews = (id) => {
        reviewsList.innerHTML = "";
        const reviews = JSON.parse(localStorage.getItem(`reviews_${id}`)) || [];
        
        if (reviews.length === 0) {
            reviewsList.innerHTML = "<p style='color:#777; font-size:0.9rem;'>No reviews yet. Be the first!</p>";
            return;
        }

        reviews.forEach(review => {
            const li = document.createElement("li");
            li.className = "review-item";
            li.innerHTML = `
                <div class="review-item-rating">
                    ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)} 
                    <span style="color:#777; font-weight:normal; font-size:0.8rem;">(${review.rating}/5)</span>
                </div>
                <div class="review-item-text">${review.text}</div>
            `;
            reviewsList.appendChild(li);
        });
    };

    // Toggle Modal State
    const toggleModal = (state) => {
        if (state) {
            modal.classList.add("active");
            modal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden"; // Prevent background scroll
        } else {
            modal.classList.remove("active");
            modal.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "auto";
        }
    };

    // Bind triggers safely (fixing existing bindings by cloning logic if necessary)
    const initTriggers = () => {
        const triggers = document.querySelectorAll(".view-details-btn");
        
        triggers.forEach(trigger => {
            trigger.addEventListener("click", (e) => {
                e.preventDefault();
                
                const id = trigger.dataset.id;
                
                // Inject Data
                currentItemId.value = id;
                modalImg.src = trigger.dataset.image || "";
                modalTitle.textContent = trigger.dataset.title || "Unknown";
                modalStats.textContent = trigger.dataset.stats || "";
                
                // Load relevant reviews
                renderReviews(id);
                toggleModal(true);
            });
        });
    };

    // Close Events
    if (closeBtn) closeBtn.addEventListener("click", () => toggleModal(false));
    if (overlay) overlay.addEventListener("click", () => toggleModal(false));
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            toggleModal(false);
        }
    });

    // Handle Form Submit
    if (reviewForm) {
        reviewForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const id = currentItemId.value;
            const ratingInput = document.getElementById("review-rating").value;
            const textInput = document.getElementById("review-text").value;

            // Simple validation
            if (!id || ratingInput < 1 || ratingInput > 5 || !textInput.trim()) return;

            // Save to LocalStorage
            const newReview = {
                rating: parseInt(ratingInput),
                text: textInput.trim().replace(/</g, "&lt;") // Basic XSS protection
            };
            
            const existingReviews = JSON.parse(localStorage.getItem(`reviews_${id}`)) || [];
            existingReviews.push(newReview);
            localStorage.setItem(`reviews_${id}`, JSON.stringify(existingReviews));

            // Reset form and re-render
            reviewForm.reset();
            renderReviews(id);
        });
    }

    // Initialize triggers
    initTriggers();
});