/*
==================================================
24 HOURS OF LE MANS
Favorites System
Part 1/5
==================================================
*/

// ==========================================
// LOCAL STORAGE KEYS
// ==========================================

const FAVORITES_KEY = "lemans_favorites";

const CURRENT_USER_KEY = "lemans_current_user";

// ==========================================
// DOM ELEMENTS
// ==========================================

const favoritesGrid = document.getElementById("favoritesGrid");

const emptyState = document.getElementById("emptyState");

const favoriteCount = document.getElementById("favoriteCount");

const clearFavoritesBtn = document.getElementById("clearFavorites");

const filterButtons = document.querySelectorAll(".filter-btn");

const logoutBtn = document.getElementById("logoutBtn");

// ==========================================
// SWEETALERT TOAST
// ==========================================

function showToast(icon, title) {

    Swal.fire({

        toast: true,

        position: "top-end",

        icon: icon,

        title: title,

        showConfirmButton: false,

        timer: 2200,

        timerProgressBar: true

    });

}

// ==========================================
// GET CURRENT USER
// ==========================================

function getCurrentUser() {

    return JSON.parse(

        localStorage.getItem(CURRENT_USER_KEY)

    );

}

const currentUser = getCurrentUser();

if (!currentUser) {

    window.location.href = "login.html";

}

// ==========================================
// GET FAVORITES
// ==========================================

function getFavorites() {

    return JSON.parse(

        localStorage.getItem(FAVORITES_KEY)

    ) || [];

}

// ==========================================
// SAVE FAVORITES
// ==========================================

function saveFavorites(favorites) {

    localStorage.setItem(

        FAVORITES_KEY,

        JSON.stringify(favorites)

    );

}

// ==========================================
// UPDATE COUNTER
// ==========================================

function updateFavoriteCount() {

    const favorites = getFavorites();

    favoriteCount.textContent = favorites.length;

}

// ==========================================
// EMPTY STATE
// ==========================================

function updateEmptyState() {

    const favorites = getFavorites();

    if (favorites.length === 0) {

        favoritesGrid.style.display = "none";

        emptyState.classList.add("show");

    }

    else {

        favoritesGrid.style.display = "grid";

        emptyState.classList.remove("show");

    }

}

console.log("Favorites Part 1 Loaded");
/*
==================================================
24 HOURS OF LE MANS
Favorites System
Part 2/5
==================================================
*/

// ==========================================
// RENDER FAVORITES
// ==========================================

function renderFavorites(filter = "all") {

    const favorites = getFavorites();

    favoritesGrid.innerHTML = "";

    let filteredFavorites = favorites;

    if (filter === "cars") {

        filteredFavorites = favorites.filter(

            item => item.type === "car"

        );

    }

    if (filter === "drivers") {

        filteredFavorites = favorites.filter(

            item => item.type === "driver"

        );

    }

    if (filteredFavorites.length === 0) {

        updateEmptyState();

        updateFavoriteCount();

        return;

    }

    favoritesGrid.style.display = "grid";

    emptyState.classList.remove("show");

    filteredFavorites.forEach(item => {

        const card = document.createElement("div");

        card.className = "favorite-card fade-in";

        card.innerHTML = `

            <span class="favorite-badge">

                ${item.type.toUpperCase()}

            </span>

            <button
                class="favorite-btn active"
                data-id="${item.id}">

                <i class="fa-solid fa-heart"></i>

            </button>

            <img
                src="${item.image}"
                alt="${item.title}"
                class="favorite-image">

            <div class="favorite-content">

                <h3>

                    ${item.title}

                </h3>

                <p>

                    ${item.description || "24 Hours of Le Mans Favorite"}

                </p>

                <div class="favorite-actions">

                    <button
                        class="view-btn"
                        onclick="viewFavorite('${item.type}', '${item.id}')">

                        View Details

                    </button>

                    <button
                        class="remove-btn"
                        onclick="removeFavorite('${item.id}')">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </div>

        `;

        favoritesGrid.appendChild(card);

    });

    updateFavoriteCount();

}

// ==========================================
// REMOVE FAVORITE
// ==========================================

function removeFavorite(id) {

    let favorites = getFavorites();

    favorites = favorites.filter(

        item => String(item.id) !== String(id)

    );

    saveFavorites(favorites);

    renderFavorites();

    updateEmptyState();

    showToast(

        "success",

        "Removed from Favorites"

    );

}

// ==========================================
// VIEW DETAILS
// ==========================================

function viewFavorite(type, id) {

    if (type === "car") {

        window.location.href = `cars.html#${id}`;

    }

    else {

        window.location.href = `drivers.html#${id}`;

    }

}

console.log("Favorites Part 2 Loaded");
/*
==================================================
24 HOURS OF LE MANS
Favorites System
Part 3/5
==================================================
*/

// ==========================================
// FILTER BUTTONS
// ==========================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>

            btn.classList.remove("active")

        );

        button.classList.add("active");

        const filter = button.dataset.filter || "all";

        renderFavorites(filter);

    });

});

// ==========================================
// CLEAR ALL FAVORITES
// ==========================================

if (clearFavoritesBtn) {

    clearFavoritesBtn.addEventListener("click", () => {

        const favorites = getFavorites();

        if (favorites.length === 0) {

            showToast(

                "info",

                "No favorites to clear."

            );

            return;

        }

        Swal.fire({

            title: "Clear Favorites?",

            text: "All favorite cars and drivers will be removed.",

            icon: "warning",

            showCancelButton: true,

            confirmButtonColor: "#E10600",

            cancelButtonColor: "#6c757d",

            confirmButtonText: "Yes, Clear"

        }).then((result) => {

            if (!result.isConfirmed) return;

            saveFavorites([]);

            renderFavorites();

            updateFavoriteCount();

            updateEmptyState();

            showToast(

                "success",

                "Favorites cleared."

            );

        });

    });

}

// ==========================================
// LOGOUT
// ==========================================

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        Swal.fire({

            title: "Logout?",

            text: "You will be redirected to the login page.",

            icon: "question",

            showCancelButton: true,

            confirmButtonColor: "#E10600",

            cancelButtonColor: "#6c757d",

            confirmButtonText: "Logout"

        }).then((result) => {

            if (!result.isConfirmed) return;

            localStorage.removeItem(CURRENT_USER_KEY);

            window.location.href = "login.html";

        });

    });

}

console.log("Favorites Part 3 Loaded");
/*
==================================================
24 HOURS OF LE MANS
Favorites System
Part 4/5
==================================================
*/

// ==========================================
// CHECK FAVORITE
// ==========================================

function isFavorite(id) {

    const favorites = getFavorites();

    return favorites.some(item =>

        String(item.id) === String(id)

    );

}

// ==========================================
// ADD FAVORITE
// ==========================================

function addFavorite(item) {

    const favorites = getFavorites();

    if (isFavorite(item.id)) {

        showToast(

            "info",

            "Already in Favorites"

        );

        return;

    }

    favorites.push(item);

    saveFavorites(favorites);

    updateFavoriteCount();

    updateEmptyState();

    renderFavorites();

    showToast(

        "success",

        "Added to Favorites"

    );

}

// ==========================================
// TOGGLE FAVORITE
// ==========================================

function toggleFavorite(item) {

    if (isFavorite(item.id)) {

        removeFavorite(item.id);

    }

    else {

        addFavorite(item);

    }

}

// ==========================================
// FAVORITE BUTTON STATUS
// ==========================================

function updateFavoriteButtons() {

    const buttons = document.querySelectorAll(

        ".favorite-btn"

    );

    buttons.forEach(button => {

        const id = button.dataset.id;

        if (!id) return;

        if (isFavorite(id)) {

            button.classList.add("active");

            button.innerHTML =

                '<i class="fa-solid fa-heart"></i>';

        }

        else {

            button.classList.remove("active");

            button.innerHTML =

                '<i class="fa-regular fa-heart"></i>';

        }

    });

}

// ==========================================
// STORAGE SYNC
// ==========================================

window.addEventListener("storage", () => {

    renderFavorites();

    updateFavoriteButtons();

    updateFavoriteCount();

    updateEmptyState();

});

// ==========================================
// AUTO REFRESH
// ==========================================

setInterval(() => {

    updateFavoriteButtons();

    updateFavoriteCount();

}, 5000);

console.log("Favorites Part 4 Loaded");
/*
==================================================
24 HOURS OF LE MANS
Favorites System
Part 5/5
==================================================
*/

// ==========================================
// LOAD FAVORITES
// ==========================================

function initializeFavorites() {

    updateFavoriteCount();

    updateEmptyState();

    renderFavorites();

    updateFavoriteButtons();

}

// ==========================================
// PAGE LOAD
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    initializeFavorites();

    console.log(

        "%c24 HOURS OF LE MANS",

        "color:#E10600;font-size:18px;font-weight:bold;"

    );

    console.log(

        "Favorites System Loaded Successfully"

    );

});

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================

document.addEventListener("keydown", (event) => {

    // Ctrl + Shift + F

    if (

        event.ctrlKey &&

        event.shiftKey &&

        event.key.toLowerCase() === "f"

    ) {

        event.preventDefault();

        renderFavorites();

        showToast(

            "success",

            "Favorites refreshed."

        );

    }

    // ESC

    if (event.key === "Escape") {

        filterButtons.forEach(btn =>

            btn.classList.remove("active")

        );

        const allBtn = document.querySelector(

            '[data-filter="all"]'

        );

        if (allBtn) {

            allBtn.classList.add("active");

        }

        renderFavorites("all");

    }

});

// ==========================================
// PAGE VISIBILITY
// ==========================================

document.addEventListener(

    "visibilitychange",

    () => {

        if (!document.hidden) {

            initializeFavorites();

        }

    }

);

// ==========================================
// BEFORE UNLOAD
// ==========================================

window.addEventListener("beforeunload", () => {

    console.log("Favorites Saved");

});

// ==========================================
// END OF FILE
// ==========================================

console.log(

    "Favorites.js Ready"

);
