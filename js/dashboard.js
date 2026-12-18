/*
==================================================
24 HOURS OF LE MANS
Dashboard
Part 1/5
==================================================
*/

// ==========================================
// LOCAL STORAGE KEYS
// ==========================================

const USERS_KEY = "lemans_users";

const CURRENT_USER_KEY = "lemans_current_user";

// ==========================================
// DOM ELEMENTS
// ==========================================

const userName = document.getElementById("userName");

const profileName = document.getElementById("profileName");

const profileEmail = document.getElementById("profileEmail");

const memberSince = document.getElementById("memberSince");

const lastLogin = document.getElementById("lastLogin");

const logoutBtn = document.getElementById("logoutBtn");

const notificationBtn =
document.getElementById("notificationBtn");

// Statistics

const favoriteDrivers =
document.getElementById("favoriteDrivers");

const favoriteCars =
document.getElementById("favoriteCars");

const galleryViews =
document.getElementById("galleryViews");

const newsRead =
document.getElementById("newsRead");

// ==========================================
// SWEET ALERT
// ==========================================

function showToast(icon, title) {

    Swal.fire({

        toast: true,

        position: "top-end",

        icon: icon,

        title: title,

        showConfirmButton: false,

        timer: 2500,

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

// ==========================================
// GET USERS
// ==========================================

function getUsers() {

    return JSON.parse(

        localStorage.getItem(USERS_KEY)

    ) || [];

}

// ==========================================
// LOGIN CHECK
// ==========================================

const currentUser = getCurrentUser();

if (!currentUser) {

    Swal.fire({

        icon: "warning",

        title: "Login Required",

        text: "Please login to access your dashboard.",

        confirmButtonColor: "#E10600"

    }).then(() => {

        window.location.href = "login.html";

    });

}

// ==========================================
// LOAD USER INFO
// ==========================================

function loadUserInfo() {

    if (!currentUser) return;

    userName.textContent =
        currentUser.name || "Racer";

    profileName.textContent =
        currentUser.name || "Racer";

    profileEmail.textContent =
        currentUser.email || "No Email";

    // Member Since

    if (currentUser.createdAt) {

        const joinDate = new Date(

            currentUser.createdAt

        );

        memberSince.textContent =
            "Member Since " +
            joinDate.getFullYear();

    }

    // Last Login

    if (currentUser.lastLogin) {

        const loginDate = new Date(

            currentUser.lastLogin

        );

        lastLogin.textContent =
            loginDate.toLocaleString();

    } else {

        lastLogin.textContent = "Just Now";

    }

}

// ==========================================
// INITIALIZE
// ==========================================

loadUserInfo();
/*
==================================================
24 HOURS OF LE MANS
Dashboard
Part 2/5
==================================================
*/

// ==========================================
// ANIMATED COUNTER
// ==========================================

function animateCounter(element, target) {

    let count = 0;

    const speed = 25;

    const increment = Math.ceil(target / 50);

    const timer = setInterval(() => {

        count += increment;

        if (count >= target) {

            count = target;

            clearInterval(timer);

        }

        element.textContent = count;

    }, speed);

}

// ==========================================
// LOAD DASHBOARD STATISTICS
// ==========================================

function loadStatistics() {

    const stats = {

        favoriteDrivers: 12,

        favoriteCars: 8,

        galleryViews: 156,

        newsRead: 47

    };

    animateCounter(
        favoriteDrivers,
        stats.favoriteDrivers
    );

    animateCounter(
        favoriteCars,
        stats.favoriteCars
    );

    animateCounter(
        galleryViews,
        stats.galleryViews
    );

    animateCounter(
        newsRead,
        stats.newsRead
    );

}

// ==========================================
// NOTIFICATION BUTTON
// ==========================================

if (notificationBtn) {

    notificationBtn.addEventListener("click", () => {

        Swal.fire({

            icon: "info",

            title: "Notifications",

            html: `
                <ul style="text-align:left;line-height:1.8;">
                    <li>🏁 Welcome to your dashboard.</li>
                    <li>🏎 Explore the latest Le Mans updates.</li>
                    <li>🔒 Your account is secure.</li>
                </ul>
            `,

            confirmButtonColor: "#E10600"

        });

    });

}

// ==========================================
// GREETING BASED ON TIME
// ==========================================

function updateGreeting() {

    const hour = new Date().getHours();

    let greeting = "Welcome Back";

    if (hour >= 5 && hour < 12) {

        greeting = "Good Morning";

    }

    else if (hour >= 12 && hour < 17) {

        greeting = "Good Afternoon";

    }

    else if (hour >= 17 && hour < 21) {

        greeting = "Good Evening";

    }

    else {

        greeting = "Good Night";

    }

    if (userName) {

        userName.parentElement.innerHTML = `
            ${greeting},
            <span id="userName">
                ${currentUser?.name || "Racer"}
            </span>
        `;

    }

}

// ==========================================
// INITIALIZE
// ==========================================

loadStatistics();

updateGreeting();
/*
==================================================
24 HOURS OF LE MANS
Dashboard
Part 3/5
==================================================
*/

// ==========================================
// UPDATE LAST LOGIN
// ==========================================

function updateLastLogin() {

    if (!currentUser) return;

    const users = getUsers();

    const index = users.findIndex(

        user => user.email === currentUser.email

    );

    if (index !== -1) {

        const now = new Date().toISOString();

        users[index].lastLogin = now;

        currentUser.lastLogin = now;

        localStorage.setItem(

            USERS_KEY,

            JSON.stringify(users)

        );

        localStorage.setItem(

            CURRENT_USER_KEY,

            JSON.stringify(currentUser)

        );

    }

}

updateLastLogin();

// ==========================================
// SAVE DASHBOARD VISIT
// ==========================================

function saveDashboardVisit() {

    const visits = parseInt(

        localStorage.getItem("dashboardVisits")

    ) || 0;

    localStorage.setItem(

        "dashboardVisits",

        visits + 1

    );

}

saveDashboardVisit();

// ==========================================
// ACTIVITY ANIMATION
// ==========================================

const activityItems =

document.querySelectorAll(".activity-item");

activityItems.forEach((item, index) => {

    item.style.opacity = "0";

    item.style.transform = "translateY(25px)";

    setTimeout(() => {

        item.style.transition =

            "all .5s ease";

        item.style.opacity = "1";

        item.style.transform =

            "translateY(0)";

    }, index * 180);

});

// ==========================================
// QUICK ACTION CARDS
// ==========================================

const actionCards =

document.querySelectorAll(".action-card");

actionCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =

            "translateY(-8px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =

            "translateY(0) scale(1)";

    });

});

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================

document.addEventListener("keydown", function (e) {

    // Alt + H → Home

    if (e.altKey && e.key.toLowerCase() === "h") {

        window.location.href = "index.html";

    }

    // Alt + G → Gallery

    if (e.altKey && e.key.toLowerCase() === "g") {

        window.location.href = "gallery.html";

    }

    // Alt + D → Drivers

    if (e.altKey && e.key.toLowerCase() === "d") {

        window.location.href = "drivers.html";

    }

});

// ==========================================
// PAGE LOAD EFFECT
// ==========================================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    requestAnimationFrame(() => {

        document.body.style.transition =

            "opacity .6s ease";

        document.body.style.opacity = "1";

    });

});

// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log(

    "%cDashboard Interactive Features Loaded",

    "color:#E10600;font-size:14px;font-weight:bold;"

);
/*
==================================================
24 HOURS OF LE MANS
Dashboard
Part 4/5
==================================================
*/

// ==========================================
// LOGOUT SYSTEM
// ==========================================

if (logoutBtn) {

    logoutBtn.addEventListener("click", logoutUser);

}

function logoutUser() {

    Swal.fire({

        title: "Logout?",

        text: "Are you sure you want to logout?",

        icon: "question",

        showCancelButton: true,

        confirmButtonColor: "#E10600",

        cancelButtonColor: "#6c757d",

        confirmButtonText: "Yes, Logout",

        cancelButtonText: "Cancel"

    }).then((result) => {

        if (result.isConfirmed) {

            // Remove Current Session

            localStorage.removeItem(CURRENT_USER_KEY);

            Swal.fire({

                icon: "success",

                title: "Logged Out",

                text: "You have been logged out successfully.",

                timer: 1800,

                showConfirmButton: false

            });

            setTimeout(() => {

                window.location.href = "login.html";

            }, 1800);

        }

    });

}

// ==========================================
// SESSION CHECK
// ==========================================

function checkSession() {

    const session = localStorage.getItem(CURRENT_USER_KEY);

    if (!session) {

        Swal.fire({

            icon: "warning",

            title: "Session Expired",

            text: "Please login again.",

            confirmButtonColor: "#E10600"

        }).then(() => {

            window.location.href = "login.html";

        });

    }

}

// Check every 30 seconds

setInterval(checkSession, 30000);

// ==========================================
// NOTIFICATION BADGE
// ==========================================

function updateNotificationBadge() {

    if (!notificationBtn) return;

    const badge = document.createElement("span");

    badge.className = "notification-badge";

    badge.textContent = "3";

    notificationBtn.style.position = "relative";

    notificationBtn.appendChild(badge);

}

updateNotificationBadge();

// ==========================================
// AUTO LOGOUT AFTER INACTIVITY
// ==========================================

let inactivityTimer;

function resetInactivityTimer() {

    clearTimeout(inactivityTimer);

    inactivityTimer = setTimeout(() => {

        Swal.fire({

            icon: "warning",

            title: "Session Timeout",

            text: "You were inactive for too long.",

            confirmButtonColor: "#E10600"

        }).then(() => {

            localStorage.removeItem(CURRENT_USER_KEY);

            window.location.href = "login.html";

        });

    }, 30 * 60 * 1000); // 30 Minutes

}

["click", "mousemove", "keydown", "scroll"].forEach(event => {

    document.addEventListener(event, resetInactivityTimer);

});

resetInactivityTimer();

// ==========================================
// WELCOME TOAST
// ==========================================

window.addEventListener("load", () => {

    if (currentUser) {

        showToast(

            "success",

            `Welcome back, ${currentUser.name}!`

        );

    }

});
/*
==================================================
24 HOURS OF LE MANS
Dashboard
Part 5/5
==================================================
*/

// ==========================================
// PROFILE AVATAR INITIAL
// ==========================================

function updateAvatar() {

    const avatar = document.querySelector(".avatar");

    if (!avatar || !currentUser) return;

    const initial =

        currentUser.name
        ? currentUser.name.charAt(0).toUpperCase()
        : "U";

    avatar.innerHTML = `<span>${initial}</span>`;

}

updateAvatar();

// ==========================================
// DASHBOARD SUMMARY
// ==========================================

function updateDashboardSummary() {

    const totalVisits =

        parseInt(localStorage.getItem("dashboardVisits")) || 1;

    console.log(

        `Dashboard Visits : ${totalVisits}`

    );

}

updateDashboardSummary();

// ==========================================
// WINDOW FOCUS
// ==========================================

window.addEventListener("focus", () => {

    console.log("Dashboard Active");

});

window.addEventListener("blur", () => {

    console.log("Dashboard Inactive");

});

// ==========================================
// FINAL INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Dashboard Initialized Successfully");

    const adminBtn = document.getElementById("adminBtn");

    if (currentUser &&
        currentUser.role === "admin") {

        adminBtn.style.display = "flex";

        adminBtn.addEventListener("click", () => {

            window.location.href = "admin.html";

        });

    }

});

// ==========================================
// PROFESSIONAL CONSOLE BANNER
// ==========================================

console.log(

`%c
██████╗  ██╗   ██╗ ██████╗ ██████╗
██╔══██╗ ██║   ██║██╔════╝ ██╔══██╗
██║  ██║ ██║   ██║██║      ██████╔╝
██║  ██║ ██║   ██║██║      ██╔═══╝
██████╔╝ ╚██████╔╝╚██████╗ ██║
╚═════╝   ╚═════╝  ╚═════╝ ╚═╝

24 HOURS OF LE MANS
Professional Dashboard Loaded
`,

"color:#E10600;font-weight:bold;font-size:12px;"

);