/*
==================================================
24 HOURS OF LE MANS
Comments & Reviews
Part 1/5
==================================================
*/
// ==========================================
// STORAGE KEYS
// ==========================================

// Current car/item from URL
const params = new URLSearchParams(window.location.search);

const currentItem = params.get("item") || "general";

// Different storage for each car
const COMMENTS_KEY = "lemans_comments_" + currentItem;

const CURRENT_USER_KEY = "lemans_current_user";

// ==========================================
// GLOBAL VARIABLES
// ==========================================

let selectedRating = 0;

// ==========================================
// DOM ELEMENTS
// ==========================================

const reviewForm =

    document.getElementById("reviewForm");

const reviewText =

    document.getElementById("reviewText");

const ratingStars =

    document.querySelectorAll(

        "#ratingSelect i"

    );

const reviewsContainer =

    document.getElementById(

        "reviewsContainer"

    );

const emptyState =

    document.getElementById(

        "emptyState"

    );

const averageRating =

    document.getElementById(

        "averageRating"

    );

const reviewCount =

    document.getElementById(

        "reviewCount"

    );

const totalReviews =

    document.getElementById(

        "totalReviews"

    );

const totalUsers =

    document.getElementById(

        "totalUsers"

    );

const positiveRate =

    document.getElementById(

        "positiveRate"

    );

// ==========================================
// GET COMMENTS
// ==========================================

function getComments() {

    return JSON.parse(

        localStorage.getItem(

            COMMENTS_KEY

        )

    ) || [];

}

// ==========================================
// SAVE COMMENTS
// ==========================================

function saveComments(comments) {

    localStorage.setItem(

        COMMENTS_KEY,

        JSON.stringify(comments)

    );

}

// ==========================================
// GET CURRENT USER
// ==========================================

function getCurrentUser() {

    return JSON.parse(

        localStorage.getItem(

            CURRENT_USER_KEY

        )

    );

}

// ==========================================
// CREATE REVIEW
// ==========================================

function createReview() {

    const user =

        getCurrentUser();

    if (!user) {

        Swal.fire({

            icon: "warning",

            title: "Login Required",

            text: "Please login to submit a review."

        });

        return null;

    }

    return {

        id: Date.now(),

        userId: user.id,

        userName: user.name,

        rating: selectedRating,

        review: reviewText.value.trim(),

        date: new Date()

            .toLocaleDateString(),

        createdAt: new Date()

            .toISOString()

    };

}
/*
==================================================
24 HOURS OF LE MANS
Comments & Reviews
Part 2/5
==================================================
*/

// ==========================================
// STAR RATING
// ==========================================

ratingStars.forEach((star) => {

    star.addEventListener("click", () => {

        selectedRating =

            parseInt(

                star.dataset.rating

            );

        updateStarSelection();

    });

});

// ==========================================
// UPDATE STARS
// ==========================================

function updateStarSelection() {

    ratingStars.forEach((star) => {

        const value =

            parseInt(

                star.dataset.rating

            );

        if (value <= selectedRating) {

            star.classList.remove(

                "fa-regular"

            );

            star.classList.add(

                "fa-solid",

                "active"

            );

        }

        else {

            star.classList.remove(

                "fa-solid",

                "active"

            );

            star.classList.add(

                "fa-regular"

            );

        }

    });

}

// ==========================================
// SUBMIT REVIEW
// ==========================================

reviewForm.addEventListener(

    "submit",

    (event) => {

        event.preventDefault();

        if (selectedRating === 0) {

            Swal.fire({

                icon: "warning",

                title: "Rating Required",

                text: "Please select a rating."

            });

            return;

        }

        if (

            reviewText.value.trim() === ""

        ) {

            Swal.fire({

                icon: "warning",

                title: "Review Required",

                text: "Please write your review."

            });

            return;

        }

        const review =

            createReview();

        if (!review) return;

        const comments =

            getComments();

        comments.unshift(review);

        saveComments(comments);

        Swal.fire({

            icon: "success",

            title: "Review Submitted",

            text: "Thank you for your feedback!",

            timer: 1500,

            showConfirmButton: false

        });

        reviewForm.reset();

        selectedRating = 0;

        updateStarSelection();

        loadReviews();

    }

);
/*
==================================================
24 HOURS OF LE MANS
Comments & Reviews
Part 3/5
==================================================
*/

// ==========================================
// LOAD REVIEWS
// ==========================================

function loadReviews() {

    const comments =

        getComments();

    reviewsContainer.innerHTML = "";

    if (comments.length === 0) {

        emptyState.style.display = "flex";

        updateStatistics([]);

        return;

    }

    emptyState.style.display = "none";

    comments.forEach((comment) => {

        reviewsContainer.appendChild(

            createReviewCard(comment)

        );

    });

    updateStatistics(comments);

}

// ==========================================
// CREATE REVIEW CARD
// ==========================================

function createReviewCard(comment) {

    const currentUser =

        getCurrentUser();

    const card =

        document.createElement("div");

    card.className = "review-card";

    let stars = "";

    for (let i = 1; i <= 5; i++) {

        stars +=

            i <= comment.rating

            ?

            '<i class="fa-solid fa-star"></i>'

            :

            '<i class="fa-regular fa-star"></i>';

    }

    const deleteButton =

        currentUser &&

        currentUser.id === comment.userId

        ?

        `

        <button

            class="delete-review"

            onclick="deleteReview(${comment.id})">

            <i class="fa-solid fa-trash"></i>

            Delete

        </button>

        `

        :

        "";

    card.innerHTML = `

        <div class="review-header">

            <div class="user-info">

                <div class="user-avatar">

                    ${comment.userName.charAt(0).toUpperCase()}

                </div>

                <div class="user-details">

                    <h3>

                        ${comment.userName}

                    </h3>

                    <span>

                        ${comment.date}

                    </span>

                </div>

            </div>

        </div>

        <div class="review-stars">

            ${stars}

        </div>

        <p class="review-text">

            ${comment.review}

        </p>

        <div class="review-actions">

            ${deleteButton}

        </div>

    `;

    return card;

}

// ==========================================
// DELETE REVIEW
// ==========================================

function deleteReview(id) {

    Swal.fire({

        title: "Delete Review?",

        text: "This action cannot be undone.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#E10600",

        cancelButtonColor: "#666",

        confirmButtonText: "Delete"

    }).then((result) => {

        if (!result.isConfirmed) return;

        let comments =

            getComments();

        comments = comments.filter(

            comment => comment.id !== id

        );

        saveComments(comments);

        loadReviews();

        Swal.fire({

            icon: "success",

            title: "Deleted",

            text: "Review removed successfully.",

            timer: 1200,

            showConfirmButton: false

        });

    });

}
/*
==================================================
24 HOURS OF LE MANS
Comments & Reviews
Part 4/5
==================================================
*/

// ==========================================
// UPDATE STATISTICS
// ==========================================

function updateStatistics(comments) {

    const total = comments.length;

    reviewCount.textContent = total;

    totalReviews.textContent = total;

    if (total === 0) {

        averageRating.textContent = "0.0";

        totalUsers.textContent = "0";

        positiveRate.textContent = "0%";

        updateAverageStars(0);

        return;

    }

    // Average Rating

    const totalRating = comments.reduce(

        (sum, comment) =>

            sum + comment.rating,

        0

    );

    const average =

        totalRating / total;

    averageRating.textContent =

        average.toFixed(1);

    updateAverageStars(average);

    // Unique Users

    const users = new Set(

        comments.map(

            comment => comment.userId

        )

    );

    totalUsers.textContent =

        users.size;

    // Positive Reviews (4★ & 5★)

    const positive = comments.filter(

        comment => comment.rating >= 4

    ).length;

    positiveRate.textContent =

        Math.round(

            (positive / total) * 100

        ) + "%";

}

// ==========================================
// UPDATE AVERAGE STARS
// ==========================================

function updateAverageStars(rating) {

    const stars =

        document.querySelectorAll(

            "#averageStars i"

        );

    stars.forEach((star, index) => {

        star.classList.remove(

            "fa-solid",

            "fa-regular"

        );

        if (index < Math.round(rating)) {

            star.classList.add(

                "fa-solid"

            );

        }

        else {

            star.classList.add(

                "fa-regular"

            );

        }

    });

}

// ==========================================
// FORMAT DATE
// ==========================================

function formatDate(dateString) {

    return new Date(

        dateString

    ).toLocaleDateString(

        "en-IN",

        {

            day: "2-digit",

            month: "short",

            year: "numeric"

        }

    );

}
/*
==================================================
24 HOURS OF LE MANS
Comments & Reviews
Part 5/5
==================================================
*/

// ==========================================
// INITIALIZE PAGE
// ==========================================

function initializePage() {

    loadReviews();

    updateStarSelection();

}

// ==========================================
// PAGE LOAD
// ==========================================

window.addEventListener(

    "load",

    () => {

        document.body.style.opacity = "1";

        initializePage();

    }

);

// ==========================================
// STORAGE SYNC
// ==========================================

window.addEventListener(

    "storage",

    () => {

        loadReviews();

    }

);

// ==========================================
// PAGE VISIBILITY
// ==========================================

document.addEventListener(

    "visibilitychange",

    () => {

        if (!document.hidden) {

            loadReviews();

        }

    }

);

// ==========================================
// KEYBOARD SHORTCUT
// Ctrl + Shift + R
// ==========================================

document.addEventListener(

    "keydown",

    (event) => {

        if (

            event.ctrlKey &&

            event.shiftKey &&

            event.key.toLowerCase() === "r"

        ) {

            event.preventDefault();

            loadReviews();

            Swal.fire({

                toast: true,

                position: "top-end",

                icon: "success",

                title: "Reviews Refreshed",

                timer: 1200,

                showConfirmButton: false

            });

        }

    }

);

// ==========================================
// EXPORT REVIEW DATA
// ==========================================

function exportReviews() {

    const comments = getComments();

    const data = JSON.stringify(

        comments,

        null,

        4

    );

    console.log(data);

    return data;

}

// ==========================================
// CLEAR ALL REVIEWS
// (Admin / Developer)
// ==========================================

function clearAllReviews() {

    localStorage.removeItem(

        COMMENTS_KEY

    );

    loadReviews();

    Swal.fire({

        icon: "success",

        title: "All Reviews Deleted",

        text: "Review database has been cleared."

    });

}

// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log(`

🏁 LE MANS COMMENTS

⭐⭐⭐⭐⭐ Reviews System Ready

Features:

✔ LocalStorage Database
✔ User Reviews
✔ 5-Star Rating
✔ Delete Own Review
✔ Average Rating
✔ Statistics
✔ Auto Refresh

Happy Racing ❤️

`);
