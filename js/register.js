/*
==================================================
24 HOURS OF LE MANS
Professional Register System
Part 1/4
==================================================
*/

// ==========================================
// DOM ELEMENTS
// ==========================================

const registerForm = document.getElementById("registerForm");

const firstNameInput = document.getElementById("firstName");

const lastNameInput = document.getElementById("lastName");

const usernameInput = document.getElementById("username");

const emailInput = document.getElementById("email");

const phoneInput = document.getElementById("phone");

const passwordInput = document.getElementById("password");

const confirmPasswordInput =
document.getElementById("confirmPassword");

const togglePassword =
document.getElementById("togglePassword");

const toggleConfirmPassword =
document.getElementById("toggleConfirmPassword");

const strengthFill =
document.getElementById("strengthFill");

const strengthText =
document.getElementById("strengthText");

const registerButton =
document.querySelector(".register-btn");

// ==========================================
// LOCAL STORAGE KEYS
// ==========================================

const USERS_KEY = "lemans_users";

// ==========================================
// SHOW / HIDE PASSWORD
// ==========================================

togglePassword.addEventListener("click", () => {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.innerHTML =
        '<i class="fa-solid fa-eye-slash"></i>';

    } else {

        passwordInput.type = "password";

        togglePassword.innerHTML =
        '<i class="fa-solid fa-eye"></i>';

    }

});

toggleConfirmPassword.addEventListener("click", () => {

    if (confirmPasswordInput.type === "password") {

        confirmPasswordInput.type = "text";

        toggleConfirmPassword.innerHTML =
        '<i class="fa-solid fa-eye-slash"></i>';

    } else {

        confirmPasswordInput.type = "password";

        toggleConfirmPassword.innerHTML =
        '<i class="fa-solid fa-eye"></i>';

    }

});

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

    return password.length >= 8;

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
// SAVE USERS
// ==========================================

function saveUsers(users) {

    localStorage.setItem(

        USERS_KEY,

        JSON.stringify(users)

    );

}
/*
==================================================
24 HOURS OF LE MANS
Professional Register System
Part 2/4
==================================================
*/

// ==========================================
// PASSWORD STRENGTH METER
// ==========================================

passwordInput.addEventListener("input", () => {

    const password = passwordInput.value;

    let strength = 0;

    if (password.length >= 8) strength++;

    if (/[A-Z]/.test(password)) strength++;

    if (/[0-9]/.test(password)) strength++;

    if (/[^A-Za-z0-9]/.test(password)) strength++;

    switch (strength) {

        case 0:

        case 1:

            strengthFill.style.width = "25%";
            strengthFill.style.background = "#ff3b30";
            strengthText.textContent = "Weak Password";
            break;

        case 2:

            strengthFill.style.width = "50%";
            strengthFill.style.background = "#ff9800";
            strengthText.textContent = "Medium Password";
            break;

        case 3:

            strengthFill.style.width = "75%";
            strengthFill.style.background = "#ffc107";
            strengthText.textContent = "Strong Password";
            break;

        case 4:

            strengthFill.style.width = "100%";
            strengthFill.style.background = "#28a745";
            strengthText.textContent = "Very Strong Password";
            break;

    }

});

// ==========================================
// CHECK USERNAME EXISTS
// ==========================================

function usernameExists(username) {

    const users = getUsers();

    return users.some(user =>
        user.username.toLowerCase() ===
        username.toLowerCase()
    );

}

// ==========================================
// CHECK EMAIL EXISTS
// ==========================================

function emailExists(email) {

    const users = getUsers();

    return users.some(user =>
        user.email.toLowerCase() ===
        email.toLowerCase()
    );

}

// ==========================================
// PASSWORD MATCH CHECK
// ==========================================

function passwordsMatch(password, confirmPassword) {

    return password === confirmPassword;

}

// ==========================================
// SWEET ALERT HELPER
// ==========================================

function showMessage(icon, title, text) {

    Swal.fire({

        icon: icon,

        title: title,

        text: text,

        confirmButtonColor: "#E10600"

    });

}
/*
==================================================
24 HOURS OF LE MANS
Professional Register System
Part 3/4
==================================================
*/

// ==========================================
// REGISTER FORM SUBMIT
// ==========================================

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const firstName = firstNameInput.value.trim();

        const lastName = lastNameInput.value.trim();

        const username = usernameInput.value.trim();

        const email = emailInput.value.trim().toLowerCase();

        const phone = phoneInput.value.trim();

        const password = passwordInput.value;

        const confirmPassword = confirmPasswordInput.value;

        const terms = document.getElementById("terms").checked;

        // ==========================
        // EMPTY VALIDATION
        // ==========================

        if (
            firstName === "" ||
            lastName === "" ||
            username === "" ||
            email === "" ||
            password === "" ||
            confirmPassword === ""
        ) {

            showMessage(
                "warning",
                "Missing Information",
                "Please fill in all required fields."
            );

            return;

        }

        // ==========================
        // EMAIL VALIDATION
        // ==========================

        if (!isValidEmail(email)) {

            showMessage(
                "error",
                "Invalid Email",
                "Please enter a valid email address."
            );

            return;

        }

        // ==========================
        // PASSWORD VALIDATION
        // ==========================

        if (!isValidPassword(password)) {

            showMessage(
                "warning",
                "Weak Password",
                "Password must contain at least 8 characters."
            );

            return;

        }

        // ==========================
        // PASSWORD MATCH
        // ==========================

        if (!passwordsMatch(password, confirmPassword)) {

            showMessage(
                "error",
                "Password Mismatch",
                "Passwords do not match."
            );

            return;

        }

        // ==========================
        // USERNAME EXISTS
        // ==========================

        if (usernameExists(username)) {

            showMessage(
                "error",
                "Username Exists",
                "Please choose another username."
            );

            return;

        }

        // ==========================
        // EMAIL EXISTS
        // ==========================

        if (emailExists(email)) {

            showMessage(
                "error",
                "Account Exists",
                "This email is already registered."
            );

            return;

        }

        // ==========================
        // TERMS
        // ==========================

        if (!terms) {

            showMessage(
                "warning",
                "Terms Required",
                "Please accept the Terms & Conditions."
            );

            return;

        }

        // ==========================
        // LOADING
        // ==========================

        registerButton.classList.add("loading");

        registerButton.disabled = true;

        setTimeout(() => {

            saveNewUser(
                firstName,
                lastName,
                username,
                email,
                phone,
                password
            );

        }, 1200);

    });

}
/*
==================================================
24 HOURS OF LE MANS
Professional Register System
Part 4/4
==================================================
*/

// ==========================================
// SAVE NEW USER
// ==========================================

function saveNewUser(
    firstName,
    lastName,
    username,
    email,
    phone,
    password
) {

    const users = getUsers();

    const newUser = {

    id: Date.now(),

    firstName: firstName,

    lastName: lastName,

    name: firstName + " " + lastName,

    username: username,

    email: email,

    phone: phone,

    password: password,

    role: email === "admin@gmail.com" ? "admin" : "user",

    status: "active",

    loginCount: 0,

    createdAt: new Date().toISOString()

};

    users.push(newUser);

    saveUsers(users);

    registerButton.classList.remove("loading");

    registerButton.disabled = false;

    Swal.fire({

        icon: "success",

        title: "Account Created!",

        text: "Your account has been created successfully.",

        confirmButtonColor: "#E10600"

    }).then(() => {

        registerForm.reset();

        strengthFill.style.width = "0%";

        strengthText.textContent = "Password Strength";

        window.location.href = "login.html";

    });

}

// ==========================================
// INITIALIZE REGISTER PAGE
// ==========================================

function initializeRegister() {

    console.log(

        "%c24 Hours of Le Mans Register Ready",

        "color:#E10600;font-size:15px;font-weight:bold;"

    );

}

initializeRegister();