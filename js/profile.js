/*
==================================================
24 HOURS OF LE MANS
User Profile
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

// Profile Card

const profileName =
document.getElementById("profileName");

const profileEmail =
document.getElementById("profileEmail");

const memberSince =
document.getElementById("memberSince");

const lastLogin =
document.getElementById("lastLogin");

const avatarInput =
document.getElementById("avatarInput");

const uploadAvatarBtn =
document.getElementById("uploadAvatarBtn");

const profileImage =
document.querySelector(".profile-image");

// Edit Profile Form

const profileForm =
document.getElementById("profileForm");

const fullName =
document.getElementById("fullName");

const email =
document.getElementById("email");

const phone =
document.getElementById("phone");

const username =
document.getElementById("username");

const bio =
document.getElementById("bio");

// Buttons

const logoutBtn =
document.getElementById("logoutBtn");

const logoutAccount =
document.getElementById("logoutAccount");

const deleteAccount =
document.getElementById("deleteAccount");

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
// LOGIN CHECK
// ==========================================

const currentUser = getCurrentUser();

if (!currentUser) {

    Swal.fire({

        icon: "warning",

        title: "Login Required",

        text: "Please login to access your profile.",

        confirmButtonColor: "#E10600"

    }).then(() => {

        window.location.href = "login.html";

    });

}

// ==========================================
// LOAD USER PROFILE
// ==========================================

function loadProfile() {

    if (!currentUser) return;

    // Profile Card

    profileName.textContent =
        currentUser.name || "Racer";

    profileEmail.textContent =
        currentUser.email || "No Email";

    // Edit Form

    fullName.value =
        currentUser.name || "";

    email.value =
        currentUser.email || "";

    phone.value =
        currentUser.phone || "";

    username.value =
        currentUser.username || "";

    bio.value =
        currentUser.bio || "";

    // Member Since

    if (currentUser.createdAt) {

        const joinDate =

        new Date(currentUser.createdAt);

        memberSince.textContent =
        "Member Since " +
        joinDate.getFullYear();

    }

    // Last Login

    if (currentUser.lastLogin) {

        lastLogin.textContent =
        "Last Login : " +

        new Date(
            currentUser.lastLogin
        ).toLocaleString();

    }

}

// ==========================================
// INITIALIZE
// ==========================================

loadProfile();
/*
==================================================
24 HOURS OF LE MANS
User Profile
Part 2/5
==================================================
*/

// ==========================================
// SAVE PROFILE
// ==========================================

if (profileForm) {

    profileForm.addEventListener("submit", saveProfile);

}

function saveProfile(e) {

    e.preventDefault();

    const users = getUsers();

    const index = users.findIndex(

        user => user.email === currentUser.email

    );

    if (index === -1) {

        showToast(

            "error",

            "User not found."

        );

        return;

    }

    // Update User

    users[index].name = fullName.value.trim();

    users[index].email = email.value.trim();

    users[index].phone = phone.value.trim();

    users[index].username = username.value.trim();

    users[index].bio = bio.value.trim();

    // Update Current User

    Object.assign(currentUser, users[index]);

    // Save

    localStorage.setItem(

        USERS_KEY,

        JSON.stringify(users)

    );

    localStorage.setItem(

        CURRENT_USER_KEY,

        JSON.stringify(currentUser)

    );

    // Refresh Profile

    loadProfile();

    showToast(

        "success",

        "Profile updated successfully."

    );

}

// ==========================================
// UPLOAD PROFILE IMAGE
// ==========================================

if (uploadAvatarBtn) {

    uploadAvatarBtn.addEventListener("click", () => {

        avatarInput.click();

    });

}

if (avatarInput) {

    avatarInput.addEventListener("change", uploadAvatar);

}

function uploadAvatar(event) {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

        showToast(

            "error",

            "Please select a valid image."

        );

        return;

    }

    const reader = new FileReader();

    reader.onload = function (e) {

        const imageData = e.target.result;

        // Save to current user

        currentUser.avatar = imageData;

        // Update users array

        const users = getUsers();

        const index = users.findIndex(

            user => user.email === currentUser.email

        );

        if (index !== -1) {

            users[index].avatar = imageData;

        }

        localStorage.setItem(

            USERS_KEY,

            JSON.stringify(users)

        );

        localStorage.setItem(

            CURRENT_USER_KEY,

            JSON.stringify(currentUser)

        );

        displayAvatar(imageData);

        showToast(

            "success",

            "Profile photo updated."

        );

    };

    reader.readAsDataURL(file);

}

// ==========================================
// DISPLAY PROFILE IMAGE
// ==========================================

function displayAvatar(imageData) {

    if (!profileImage) return;

    profileImage.innerHTML = `

        <img
            src="${imageData}"
            alt="Profile">

    `;

}

// ==========================================
// LOAD SAVED AVATAR
// ==========================================

if (currentUser && currentUser.avatar) {

    displayAvatar(currentUser.avatar);

}
/*
==================================================
24 HOURS OF LE MANS
User Profile
Part 3/5
==================================================
*/

// ==========================================
// PASSWORD DOM ELEMENTS
// ==========================================

const passwordForm =
document.getElementById("passwordForm");

const currentPassword =
document.getElementById("currentPassword");

const newPassword =
document.getElementById("newPassword");

const confirmPassword =
document.getElementById("confirmPassword");

const togglePasswords =
document.querySelectorAll(".toggle-password");

// ==========================================
// SHOW / HIDE PASSWORD
// ==========================================

togglePasswords.forEach(toggle => {

    toggle.addEventListener("click", () => {

        const target =
        document.getElementById(

            toggle.dataset.target

        );

        const icon =
        toggle.querySelector("i");

        if (target.type === "password") {

            target.type = "text";

            icon.classList.remove("fa-eye");

            icon.classList.add("fa-eye-slash");

        } else {

            target.type = "password";

            icon.classList.remove("fa-eye-slash");

            icon.classList.add("fa-eye");

        }

    });

});

// ==========================================
// CHANGE PASSWORD
// ==========================================

if (passwordForm) {

    passwordForm.addEventListener(

        "submit",

        updatePassword

    );

}

function updatePassword(e) {

    e.preventDefault();

    if (

        !currentPassword.value ||

        !newPassword.value ||

        !confirmPassword.value

    ) {

        showToast(

            "warning",

            "Please fill all password fields."

        );

        return;

    }

    if (

        currentPassword.value !==

        currentUser.password

    ) {

        showToast(

            "error",

            "Current password is incorrect."

        );

        return;

    }

    if (

        newPassword.value.length < 8

    ) {

        showToast(

            "warning",

            "Password must be at least 8 characters."

        );

        return;

    }

    if (

        newPassword.value !==

        confirmPassword.value

    ) {

        showToast(

            "error",

            "Passwords do not match."

        );

        return;

    }

    if (

        newPassword.value ===

        currentPassword.value

    ) {

        showToast(

            "warning",

            "New password must be different."

        );

        return;

    }

    // Update Password

    const users = getUsers();

    const index = users.findIndex(

        user =>

        user.email === currentUser.email

    );

    if (index !== -1) {

        users[index].password =

        newPassword.value;

    }

    currentUser.password =

    newPassword.value;

    localStorage.setItem(

        USERS_KEY,

        JSON.stringify(users)

    );

    localStorage.setItem(

        CURRENT_USER_KEY,

        JSON.stringify(currentUser)

    );

    passwordForm.reset();

    Swal.fire({

        icon: "success",

        title: "Password Updated",

        text: "Your password has been changed successfully.",

        confirmButtonColor: "#E10600"

    });

}

// ==========================================
// PASSWORD STRENGTH
// ==========================================

newPassword?.addEventListener("input", () => {

    const password = newPassword.value;

    let strength = "";

    if (password.length < 6) {

        strength = "Weak";

    } else if (

        password.length < 10

    ) {

        strength = "Medium";

    } else {

        strength = "Strong";

    }

    console.log(

        "Password Strength:",

        strength

    );

});
/*
==================================================
24 HOURS OF LE MANS
User Profile
Part 4/5
==================================================
*/

// ==========================================
// LOGOUT SYSTEM
// ==========================================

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

            localStorage.removeItem(CURRENT_USER_KEY);

            Swal.fire({

                icon: "success",

                title: "Logged Out",

                text: "See you again!",

                timer: 1800,

                showConfirmButton: false

            });

            setTimeout(() => {

                window.location.href = "login.html";

            }, 1800);

        }

    });

}

logoutBtn?.addEventListener("click", logoutUser);

logoutAccount?.addEventListener("click", logoutUser);

// ==========================================
// DELETE ACCOUNT
// ==========================================

deleteAccount?.addEventListener("click", () => {

    Swal.fire({

        title: "Delete Account?",

        text: "This action cannot be undone!",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#E10600",

        cancelButtonColor: "#6c757d",

        confirmButtonText: "Delete",

        cancelButtonText: "Cancel"

    }).then((result) => {

        if (!result.isConfirmed) return;

        let users = getUsers();

        users = users.filter(

            user => user.email !== currentUser.email

        );

        localStorage.setItem(

            USERS_KEY,

            JSON.stringify(users)

        );

        localStorage.removeItem(CURRENT_USER_KEY);

        Swal.fire({

            icon: "success",

            title: "Account Deleted",

            text: "Your account has been removed.",

            confirmButtonColor: "#E10600"

        }).then(() => {

            window.location.href = "register.html";

        });

    });

});

// ==========================================
// ACCOUNT STATISTICS
// ==========================================

const loginCount =
document.getElementById("loginCount");

const dashboardVisits =
document.getElementById("dashboardVisits");

const accountAge =
document.getElementById("accountAge");

// ==========================================
// LOAD STATISTICS
// ==========================================

function loadStatistics() {

    // Login Count

    if (loginCount) {

        loginCount.textContent =

        currentUser.loginCount || 0;

    }

    // Dashboard Visits

    if (dashboardVisits) {

        dashboardVisits.textContent =

        localStorage.getItem("dashboardVisits") || 0;

    }

    // Account Age

    if (

        accountAge &&

        currentUser.createdAt

    ) {

        const created =

        new Date(currentUser.createdAt);

        const today =

        new Date();

        const days =

        Math.floor(

            (today - created) /

            (1000 * 60 * 60 * 24)

        );

        accountAge.textContent =

        days;

    }

}

loadStatistics();

// ==========================================
// AUTO REFRESH LAST LOGIN
// ==========================================

if (lastLogin) {

    const now = new Date();

    lastLogin.textContent =

    "Last Login : " +

    now.toLocaleString();

}
/*
==================================================
24 HOURS OF LE MANS
User Profile
Part 5/5
==================================================
*/

// ==========================================
// SESSION CHECK
// ==========================================

function checkSession() {

    if (!localStorage.getItem(CURRENT_USER_KEY)) {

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

checkSession();

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================

document.addEventListener("keydown", (event) => {

    // Ctrl + S

    if (event.ctrlKey && event.key.toLowerCase() === "s") {

        event.preventDefault();

        profileForm?.requestSubmit();

    }

    // Escape

    if (event.key === "Escape") {

        document.activeElement.blur();

    }

});

// ==========================================
// BEFORE UNLOAD WARNING
// ==========================================

let profileChanged = false;

const profileInputs = document.querySelectorAll(

    "#profileForm input, #profileForm textarea"

);

profileInputs.forEach(input => {

    input.addEventListener("input", () => {

        profileChanged = true;

    });

});

profileForm?.addEventListener("submit", () => {

    profileChanged = false;

});

window.addEventListener("beforeunload", (event) => {

    if (!profileChanged) return;

    event.preventDefault();

    event.returnValue = "";

});

// ==========================================
// PAGE LOADED
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Profile Page Loaded Successfully");

});

// ==========================================
// PROFESSIONAL CONSOLE BANNER
// ==========================================

console.log(

`%c
██████╗ ██████╗  ██████╗ ███████╗██╗██╗     ███████╗
██╔══██╗██╔══██╗██╔═══██╗██╔════╝██║██║     ██╔════╝
██████╔╝██████╔╝██║   ██║█████╗  ██║██║     █████╗
██╔═══╝ ██╔══██╗██║   ██║██╔══╝  ██║██║     ██╔══╝
██║     ██║  ██║╚██████╔╝██║     ██║███████╗███████╗
╚═╝     ╚═╝  ╚═╝ ╚═════╝ ╚═╝     ╚═╝╚══════╝╚══════╝

24 HOURS OF LE MANS
User Profile Module Loaded
Designed & Developed by Meet Sondagar
`,

"color:#E10600;font-size:12px;font-weight:bold;"

);

// ==========================================
// FINAL INITIALIZATION
// ==========================================

(function initProfile() {

    loadProfile();

    loadStatistics();

    console.log("Profile Initialized");

})();