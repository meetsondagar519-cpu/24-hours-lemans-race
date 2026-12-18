/*
==================================================
24 HOURS OF LE MANS
Professional Login System
Part 1/4
==================================================
*/

// ==========================================
// DOM ELEMENTS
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

const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");

const passwordInput = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const rememberMe = document.getElementById("rememberMe");

const loginButton = document.querySelector(".login-btn");

// ==========================================
// LOCAL STORAGE KEYS
// ==========================================

const USERS_KEY = "lemans_users";

const CURRENT_USER_KEY = "lemans_current_user";

const REMEMBER_KEY = "lemans_remember";

// ==========================================
// PASSWORD SHOW / HIDE
// ==========================================

if (togglePassword && passwordInput) {

    togglePassword.addEventListener("click", function (e) {

        e.preventDefault();

        const icon = this.querySelector("i");

        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            icon.className = "fa-solid fa-eye-slash";

        } else {

            passwordInput.type = "password";

            icon.className = "fa-solid fa-eye";

        }

    });

}
// ==========================================
// EMAIL VALIDATION
// ==========================================

function isValidEmail(email) {

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

}

// ==========================================
// PASSWORD VALIDATION
// ==========================================

function isValidPassword(password) {

    return password.length >= 6;

}

// ==========================================
// GET ALL USERS
// ==========================================

function getUsers() {

    return JSON.parse(

        localStorage.getItem(USERS_KEY)

    ) || [];

}

// ==========================================
// SAVE USERS
// ==========================================

function saveUsers(users) {

    localStorage.setItem(

        USERS_KEY,

        JSON.stringify(users)

    );

}

// ==========================================
// SAVE CURRENT USER
// ==========================================

function saveCurrentUser(user) {

    localStorage.setItem(

        CURRENT_USER_KEY,

        JSON.stringify(user)

    );

}
/*
==================================================
24 HOURS OF LE MANS
Professional Login System
Part 2/4
==================================================
*/

// ==========================================
// LOGIN FORM SUBMIT
// ==========================================

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = emailInput.value.trim().toLowerCase();

        const password = passwordInput.value.trim();

        // ==========================
        // EMPTY VALIDATION
        // ==========================

        if (email === "" || password === "") {

            Swal.fire({

    icon: "warning",

    title: "Missing Information",

    text: "Please fill in all fields."

});

            return;

        }

        // ==========================
        // EMAIL VALIDATION
        // ==========================

        if (!isValidEmail(email)) {

            Swal.fire({

    icon: "error",

    title: "Invalid Email",

    text: "Please enter a valid email address."

});

            emailInput.focus();

            return;

        }

        // ==========================
        // PASSWORD VALIDATION
        // ==========================

        if (!isValidPassword(password)) {

            Swal.fire({

    icon: "warning",

    title: "Weak Password",

    text: "Password must contain at least 6 characters."

});

            passwordInput.focus();

            return;

        }

        // ==========================
        // BUTTON LOADING
        // ==========================

        loginButton.classList.add("loading");

        loginButton.disabled = true;

        // Simulate Login Request

        setTimeout(() => {

            authenticateUser(email, password);

        }, 1200);

    });

}

// ==========================================
// AUTHENTICATE USER
// ==========================================

function authenticateUser(email, password) {

    const users = getUsers();

    const user = users.find(

        item => item.email === email

    );

    // User Not Found

    if (!user) {

        loginButton.classList.remove("loading");

        loginButton.disabled = false;

        Swal.fire({

    icon: "error",

    title: "Account Not Found",

    text: "No account found with this email."

});

        return;

    }

    // Password Incorrect

    if (user.password !== password) {

        loginButton.classList.remove("loading");

        loginButton.disabled = false;

        Swal.fire({

    icon: "error",

    title: "Login Failed",

    text: "Incorrect password."

});

        return;

    }

    // Login Success

    user.loginCount = (user.loginCount || 0) + 1;
    const index = users.findIndex(item => item.email === email);
    if (index !== -1) {
        users[index].loginCount = user.loginCount;
        saveUsers(users);
    }

    saveCurrentUser(user);

    handleRememberMe(email);

    loginSuccess(user);

}
/*
==================================================
24 HOURS OF LE MANS
Professional Login System
Part 3/4
==================================================
*/

// ==========================================
// REMEMBER ME
// ==========================================

function handleRememberMe(email) {

    if (rememberMe && rememberMe.checked) {

        localStorage.setItem(

            REMEMBER_KEY,

            email

        );

    } else {

        localStorage.removeItem(

            REMEMBER_KEY

        );

    }

}

// ==========================================
// AUTO FILL REMEMBERED EMAIL
// ==========================================

window.addEventListener("DOMContentLoaded", () => {

    const rememberedEmail =

        localStorage.getItem(REMEMBER_KEY);

    if (rememberedEmail) {

        emailInput.value = rememberedEmail;

        rememberMe.checked = true;

    }

});

// ==========================================
// LOGIN SUCCESS
// ==========================================

function loginSuccess(user) {

    loginButton.classList.remove("loading");

    loginButton.disabled = false;

    // ⭐ Current user save karo
    saveCurrentUser(user);

    Swal.fire({

        icon: "success",

        title: "Login Successful",

        text: `Welcome back, ${user.name}!`,

        timer: 1800,

        showConfirmButton: false

    });

    setTimeout(() => {

        // Admin hoy to Admin Panel
        if (user.role === "admin") {

            window.location.href = "admin.html";

        } else {

            window.location.href = "dashboard.html";

        }

    }, 800);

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
// CHECK LOGIN STATUS
// ==========================================

function isLoggedIn() {

    return getCurrentUser() !== null;

}
/*
==================================================
24 HOURS OF LE MANS
Professional Login System
Part 4/4
==================================================
*/

// ==========================================
// AUTO REDIRECT IF ALREADY LOGGED IN
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    if (isLoggedIn()) {

        console.log("User already logged in.");

        // Uncomment if you want auto redirect

        // window.location.href = "dashboard.html";

    }

});

// ==========================================
// LOGOUT
// ==========================================

function logout() {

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

        localStorage.removeItem(CURRENT_USER_KEY);

        Swal.fire({

            icon: "success",

            title: "Logged Out",

            text: "You have been logged out successfully.",

            timer: 1500,

            showConfirmButton: false

        }).then(() => {

            window.location.href = "login.html";

        });

    }

});

    localStorage.removeItem(

        CURRENT_USER_KEY

    );

    alert("Logged out successfully.");

    window.location.href = "login.html";

}

// ==========================================
// SESSION CHECK
// ==========================================

function requireLogin() {

    if (!isLoggedIn()) {

        Swal.fire({

    icon: "warning",

    title: "Authentication Required",

    text: "Please login first."

}).then(() => {

    window.location.href = "login.html";

});

        window.location.href = "login.html";

    }

}

// ==========================================
// GET USER BY EMAIL
// ==========================================

function getUserByEmail(email) {

    const users = getUsers();

    return users.find(

        user => user.email === email

    );

}

// ==========================================
// CLEAR LOGIN FORM
// ==========================================

function clearForm() {

    if (!loginForm) return;

    loginForm.reset();

}

// ==========================================
// INITIALIZE LOGIN
// ==========================================

function initializeLogin() {

    console.log(

        "%c24 Hours of Le Mans Login Ready",

        "color:#E10600;font-size:15px;font-weight:bold;"

    );

}

initializeLogin();