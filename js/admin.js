/*
==================================================
24 HOURS OF LE MANS
Admin Panel
Part 1/6
==================================================
*/

// ==========================================
// LOCAL STORAGE KEYS
// ==========================================

const USERS_KEY = "lemans_users";

const CURRENT_USER_KEY = "lemans_current_user";

const VISITS_KEY = "dashboardVisits";

// ==========================================
// DOM ELEMENTS
// ==========================================

// Dashboard Cards

const totalUsers =
document.getElementById("totalUsers");

const activeUsers =
document.getElementById("activeUsers");

const totalLogins =
document.getElementById("totalLogins");

const dashboardVisits =
document.getElementById("dashboardVisits");

// User Management

const userTableBody =
document.getElementById("userTableBody");

const searchUser =
document.getElementById("searchUser");

// Buttons

const exportUsers =
document.getElementById("exportUsers");

const resetDatabase =
document.getElementById("resetDatabase");

const adminLogout =
document.getElementById("adminLogout");

// Activity

const activityList =
document.getElementById("activityList");

// ==========================================
// SWEET ALERT TOAST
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
// GET USERS
// ==========================================

function getUsers() {

    return JSON.parse(

        localStorage.getItem(USERS_KEY)

    ) || [];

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
// ADMIN AUTHENTICATION
// ==========================================

const currentUser = getCurrentUser();

if (!currentUser) {

    Swal.fire({

        icon: "warning",

        title: "Login Required",

        text: "Please login first.",

        confirmButtonColor: "#E10600"

    }).then(() => {

        window.location.href = "login.html";

    });

}

// Optional Admin Role Check

if (

    currentUser &&

    currentUser.role &&

    currentUser.role !== "admin"

) {

    Swal.fire({

        icon: "error",

        title: "Access Denied",

        text: "Administrator access only.",

        confirmButtonColor: "#E10600"

    }).then(() => {

        window.location.href = "dashboard.html";

    });

}

// ==========================================
// DASHBOARD STATISTICS
// ==========================================

function loadDashboardStats() {

    const users = getUsers();

    // Total Users

    if (totalUsers) {

        totalUsers.textContent = users.length;

    }

    // Active Users

    const active = users.filter(

        user => user.status !== "blocked"

    );

    if (activeUsers) {

        activeUsers.textContent = active.length;

    }

    // Total Logins

    const logins = users.reduce(

        (sum, user) =>

        sum + (user.loginCount || 0),

        0

    );

    if (totalLogins) {

        totalLogins.textContent = logins;

    }

    // Dashboard Visits

    if (dashboardVisits) {

        dashboardVisits.textContent =

        localStorage.getItem(VISITS_KEY) || 0;

    }

}

// ==========================================
// INITIALIZE
// ==========================================

loadDashboardStats();

console.log("Admin Panel Loaded");
/*
==================================================
24 HOURS OF LE MANS
Admin Panel
Part 2/6
==================================================
*/

// ==========================================
// LOAD USERS TABLE
// ==========================================

function loadUsersTable(filteredUsers = null) {

    const users = filteredUsers || getUsers();

    if (!userTableBody) return;

    userTableBody.innerHTML = "";

    if (users.length === 0) {

        userTableBody.innerHTML = `

            <tr>

                <td colspan="5"
                    style="text-align:center;padding:30px;">

                    No users found.

                </td>

            </tr>

        `;

        return;

    }

    users.forEach((user, index) => {

        const status = user.status || "active";

        userTableBody.innerHTML += `

            <tr>

                <td>${user.fullName || "-"}</td>

                <td>${user.email || "-"}</td>

                <td>${user.username || "-"}</td>

                <td>

                    <span class="status ${status}">

                        ${status.toUpperCase()}

                    </span>

                </td>

                <td>

                    <div class="action-group">

                        <button
                            class="action-icon edit"
                            onclick="editUser(${index})">

                            <i class="fa-solid fa-pen"></i>

                        </button>

                        <button
                            class="action-icon block"
                            onclick="toggleBlockUser(${index})">

                            <i class="fa-solid fa-ban"></i>

                        </button>

                        <button
                            class="action-icon delete"
                            onclick="deleteUser(${index})">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>

                </td>

            </tr>

        `;

    });

}

// ==========================================
// SEARCH USERS
// ==========================================

searchUser?.addEventListener("input", function () {

    const keyword = this.value.trim().toLowerCase();

    const filtered = getUsers().filter(user => {

        return (

            (user.fullName || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (user.email || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (user.username || "")
                .toLowerCase()
                .includes(keyword)

        );

    });

    loadUsersTable(filtered);

});

// ==========================================
// REFRESH TABLE
// ==========================================

loadUsersTable();

// ==========================================
// ACTIVITY LOG
// ==========================================

function addActivity(message) {

    if (!activityList) return;

    const item = document.createElement("li");

    item.innerHTML = `

        <i class="fa-solid fa-circle-info"></i>

        <span>

            ${message}

        </span>

    `;

    activityList.prepend(item);

    while (activityList.children.length > 8) {

        activityList.removeChild(

            activityList.lastElementChild

        );

    }

}

addActivity("User table loaded successfully.");

console.log("Users Loaded");
/*
==================================================
24 HOURS OF LE MANS
Admin Panel
Part 3/6
==================================================
*/

// ==========================================
// EDIT USER
// ==========================================

function editUser(index) {

    const users = getUsers();

    const user = users[index];

    if (!user) return;

    Swal.fire({

        title: "Edit User",

        html: `

            <input
                id="swalName"
                class="swal2-input"
                placeholder="Full Name"
                value="${user.fullName || ""}">

            <input
                id="swalEmail"
                class="swal2-input"
                placeholder="Email"
                value="${user.email || ""}">

            <input
                id="swalUsername"
                class="swal2-input"
                placeholder="Username"
                value="${user.username || ""}">

        `,

        focusConfirm: false,

        confirmButtonText: "Save",

        confirmButtonColor: "#E10600",

        showCancelButton: true,

        preConfirm: () => {

            return {

                fullName:

                document.getElementById("swalName").value.trim(),

                email:

                document.getElementById("swalEmail").value.trim(),

                username:

                document.getElementById("swalUsername").value.trim()

            };

        }

    }).then(result => {

        if (!result.isConfirmed) return;

        users[index].fullName = result.value.fullName;

        users[index].email = result.value.email;

        users[index].username = result.value.username;

        localStorage.setItem(

            USERS_KEY,

            JSON.stringify(users)

        );

        loadUsersTable();

        loadDashboardStats();

        addActivity(

            `User "${result.value.fullName}" updated.`

        );

        showToast(

            "success",

            "User updated successfully."

        );

    });

}

// ==========================================
// BLOCK / UNBLOCK USER
// ==========================================

function toggleBlockUser(index) {

    const users = getUsers();

    const user = users[index];

    if (!user) return;

    const blocked = user.status === "blocked";

    Swal.fire({

        title: blocked

            ? "Unblock User?"

            : "Block User?",

        text: blocked

            ? "This user will be able to login again."

            : "The user will not be able to login.",

        icon: "question",

        showCancelButton: true,

        confirmButtonColor: "#E10600",

        confirmButtonText: blocked

            ? "Unblock"

            : "Block"

    }).then(result => {

        if (!result.isConfirmed) return;

        user.status = blocked

            ? "active"

            : "blocked";

        users[index] = user;

        localStorage.setItem(

            USERS_KEY,

            JSON.stringify(users)

        );

        loadUsersTable();

        loadDashboardStats();

        addActivity(

            `${user.fullName} ${blocked ? "unblocked" : "blocked"}.`

        );

        showToast(

            "success",

            blocked

                ? "User unblocked."

                : "User blocked."

        );

    });

}

// ==========================================
// DELETE USER
// ==========================================

function deleteUser(index) {

    const users = getUsers();

    const user = users[index];

    if (!user) return;

    Swal.fire({

        title: "Delete User?",

        text: "This action cannot be undone.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#E10600",

        cancelButtonColor: "#6c757d",

        confirmButtonText: "Delete"

    }).then(result => {

        if (!result.isConfirmed) return;

        users.splice(index, 1);

        localStorage.setItem(

            USERS_KEY,

            JSON.stringify(users)

        );

        loadUsersTable();

        loadDashboardStats();

        addActivity(

            `User "${user.fullName}" deleted.`

        );

        showToast(

            "success",

            "User deleted successfully."

        );

    });

}

console.log("CRUD Functions Loaded");
/*
==================================================
24 HOURS OF LE MANS
Admin Panel
Part 4/6
==================================================
*/

// ==========================================
// ANIMATED COUNTER
// ==========================================

function animateCounter(element, target) {

    if (!element) return;

    let current = 0;

    const increment = Math.max(1, Math.ceil(target / 50));

    const timer = setInterval(() => {

        current += increment;

        if (current >= target) {

            current = target;

            clearInterval(timer);

        }

        element.textContent = current;

    }, 20);

}

// ==========================================
// LOAD DASHBOARD COUNTERS
// ==========================================

function loadAnimatedStats() {

    const users = getUsers();

    const total = users.length;

    const active = users.filter(

        user => user.status !== "blocked"

    ).length;

    const logins = users.reduce(

        (sum, user) => sum + (user.loginCount || 0),

        0

    );

    const visits = Number(

        localStorage.getItem(VISITS_KEY)

    ) || 0;

    animateCounter(totalUsers, total);

    animateCounter(activeUsers, active);

    animateCounter(totalLogins, logins);

    animateCounter(dashboardVisits, visits);

}

loadAnimatedStats();

// ==========================================
// CHART.JS
// ==========================================

const chartCanvas = document.getElementById("userChart");

if (chartCanvas) {

    const users = getUsers();

    const active = users.filter(

        user => user.status !== "blocked"

    ).length;

    const blocked = users.filter(

        user => user.status === "blocked"

    ).length;

    new Chart(chartCanvas, {

        type: "doughnut",

        data: {

            labels: [

                "Active Users",

                "Blocked Users"

            ],

            datasets: [

                {

                    data: [

                        active,

                        blocked

                    ],

                    backgroundColor: [

                        "#4CAF50",

                        "#E10600"

                    ],

                    borderWidth: 0

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    labels: {

                        color: "#ffffff",

                        font: {

                            size: 14

                        }

                    }

                }

            }

        }

    });

}

// ==========================================
// EXPORT USERS TO CSV
// ==========================================

if (exportUsers) {

    exportUsers.addEventListener("click", () => {

        const users = getUsers();

        if (!users.length) {

            showToast(

                "warning",

                "No users found."

            );

            return;

        }

        let csv =

            "Full Name,Email,Username,Status\n";

        users.forEach(user => {

            csv +=

                `"${user.fullName || ""}",` +

                `"${user.email || ""}",` +

                `"${user.username || ""}",` +

                `"${user.status || "active"}"\n`;

        });

        const blob = new Blob(

            [csv],

            {

                type: "text/csv"

            }

        );

        const url =

            URL.createObjectURL(blob);

        const link =

            document.createElement("a");

        link.href = url;

        link.download =

            "lemans_users.csv";

        link.click();

        URL.revokeObjectURL(url);

        addActivity(

            "User list exported."

        );

        showToast(

            "success",

            "CSV exported successfully."

        );

    });

}

console.log("Analytics Loaded");
/*
==================================================
24 HOURS OF LE MANS
Admin Panel
Part 5/6
==================================================
*/

// ==========================================
// RESET DATABASE
// ==========================================

if (resetDatabase) {

    resetDatabase.addEventListener("click", () => {

        Swal.fire({

            title: "Reset Database?",

            text: "All registered users will be permanently deleted.",

            icon: "warning",

            showCancelButton: true,

            confirmButtonColor: "#E10600",

            cancelButtonColor: "#6c757d",

            confirmButtonText: "Yes, Reset"

        }).then((result) => {

            if (!result.isConfirmed) return;

            localStorage.removeItem(USERS_KEY);

            loadUsersTable([]);

            loadDashboardStats();

            loadAnimatedStats();

            addActivity("Database reset by administrator.");

            showToast(

                "success",

                "Database reset successfully."

            );

        });

    });

}

// ==========================================
// ADMIN LOGOUT
// ==========================================

if (adminLogout) {

    adminLogout.addEventListener("click", () => {

        Swal.fire({

            title: "Logout?",

            text: "You will be returned to the login page.",

            icon: "question",

            showCancelButton: true,

            confirmButtonColor: "#E10600",

            cancelButtonColor: "#6c757d",

            confirmButtonText: "Logout"

        }).then((result) => {

            if (!result.isConfirmed) return;

            localStorage.removeItem(CURRENT_USER_KEY);

            showToast(

                "success",

                "Logged out successfully."

            );

            setTimeout(() => {

                window.location.href = "login.html";

            }, 800);

        });

    });

}

// ==========================================
// DASHBOARD VISITS
// ==========================================

function increaseDashboardVisits() {

    let visits = Number(

        localStorage.getItem(VISITS_KEY)

    ) || 0;

    visits++;

    localStorage.setItem(

        VISITS_KEY,

        visits

    );

    if (dashboardVisits) {

        dashboardVisits.textContent = visits;

    }

}

increaseDashboardVisits();

// ==========================================
// AUTO ACTIVITY LOG
// ==========================================

function logSystemActivity() {

    const time = new Date().toLocaleTimeString();

    addActivity(

        `Admin dashboard opened at ${time}.`

    );

}

logSystemActivity();

// ==========================================
// STORAGE UTILITIES
// ==========================================

function saveUsers(users) {

    localStorage.setItem(

        USERS_KEY,

        JSON.stringify(users)

    );

}

function clearActivities() {

    if (!activityList) return;

    activityList.innerHTML = "";

    addActivity("Activity log cleared.");

}

// ==========================================
// PAGE LOAD
// ==========================================

window.addEventListener("load", () => {

    loadDashboardStats();

    loadAnimatedStats();

    loadUsersTable();

    console.log("Admin Dashboard Ready");

});
/*
==================================================
24 HOURS OF LE MANS
Admin Panel
Part 6/6
==================================================
*/

// ==========================================
// LIVE REFRESH
// ==========================================

function refreshDashboard() {

    loadDashboardStats();

    loadUsersTable();

}

setInterval(refreshDashboard, 30000);

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================

document.addEventListener("keydown", (event) => {

    // Ctrl + F = Focus Search

    if (event.ctrlKey && event.key.toLowerCase() === "f") {

        event.preventDefault();

        searchUser?.focus();

    }

    // Escape = Clear Search

    if (event.key === "Escape") {

        if (searchUser) {

            searchUser.value = "";

            loadUsersTable();

        }

    }

    // Ctrl + R = Refresh Dashboard

    if (event.ctrlKey && event.key.toLowerCase() === "r") {

        event.preventDefault();

        refreshDashboard();

        showToast(

            "success",

            "Dashboard refreshed."

        );

    }

});

// ==========================================
// STORAGE EVENT
// ==========================================

window.addEventListener("storage", () => {

    refreshDashboard();

});

// ==========================================
// AUTO SAVE ACTIVITY
// ==========================================

window.addEventListener("beforeunload", () => {

    addActivity("Admin session closed.");

});

// ==========================================
// SYSTEM INFORMATION
// ==========================================

console.log(

    "%c24 HOURS OF LE MANS ADMIN PANEL",

    "color:#E10600;font-size:18px;font-weight:bold;"

);

console.log(

    "Developed by Meet Sondagar"

);

console.log(

    "Admin Panel Initialized Successfully"

);

// ==========================================
// FINAL INITIALIZATION
// ==========================================

(function initAdminPanel() {

    refreshDashboard();

    loadAnimatedStats();

    addActivity("Admin panel initialized successfully.");

    showToast(

        "success",

        "Welcome to the Admin Panel."

    );

})();

// ==========================================
// END OF FILE
// ==========================================