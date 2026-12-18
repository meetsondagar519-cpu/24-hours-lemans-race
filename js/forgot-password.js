/*
==================================================
24 HOURS OF LE MANS
Forgot Password System
Part 1/5
==================================================
*/

// ==========================================
// DOM ELEMENTS
// ==========================================

const forgotForm = document.getElementById("forgotForm");

const emailInput = document.getElementById("email");

const otpInput = document.getElementById("otp");

const newPasswordInput = document.getElementById("newPassword");

const confirmPasswordInput =
document.getElementById("confirmPassword");

const toggleNewPassword =
document.getElementById("toggleNewPassword");

const toggleConfirmPassword =
document.getElementById("toggleConfirmPassword");

const sendOtpBtn =
document.getElementById("sendOtpBtn");

const resetBtn =
document.getElementById("resetBtn");

const strengthFill =
document.getElementById("strengthFill");

const strengthText =
document.getElementById("strengthText");

// ==========================================
// LOCAL STORAGE
// ==========================================

const USERS_KEY = "lemans_users";

let generatedOTP = "";

// ==========================================
// GET USERS
// ==========================================

function getUsers(){

    return JSON.parse(

        localStorage.getItem(USERS_KEY)

    ) || [];

}

// ==========================================
// SAVE USERS
// ==========================================

function saveUsers(users){

    localStorage.setItem(

        USERS_KEY,

        JSON.stringify(users)

    );

}

// ==========================================
// EMAIL VALIDATION
// ==========================================

function isValidEmail(email){

    const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

}

// ==========================================
// PASSWORD VALIDATION
// ==========================================

function isValidPassword(password){

    return password.length >= 8;

}

// ==========================================
// SHOW MESSAGE
// ==========================================

function showMessage(icon,title,text){

    Swal.fire({

        icon:icon,

        title:title,

        text:text,

        confirmButtonColor:"#E10600"

    });

}
/*
==================================================
24 HOURS OF LE MANS
Forgot Password System
Part 2/5
==================================================
*/

// ==========================================
// SHOW / HIDE NEW PASSWORD
// ==========================================

if (toggleNewPassword && newPasswordInput) {

    toggleNewPassword.addEventListener("click", function () {

        const icon = this.querySelector("i");

        if (newPasswordInput.type === "password") {

            newPasswordInput.type = "text";

            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");

        } else {

            newPasswordInput.type = "password";

            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");

        }

    });

}

// ==========================================
// SHOW / HIDE CONFIRM PASSWORD
// ==========================================

if (toggleConfirmPassword && confirmPasswordInput) {

    toggleConfirmPassword.addEventListener("click", function () {

        const icon = this.querySelector("i");

        if (confirmPasswordInput.type === "password") {

            confirmPasswordInput.type = "text";

            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");

        } else {

            confirmPasswordInput.type = "password";

            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");

        }

    });

}

// ==========================================
// PASSWORD STRENGTH METER
// ==========================================

newPasswordInput.addEventListener("input", () => {

    const password = newPasswordInput.value;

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
// GENERATE OTP
// ==========================================

function generateOTP() {

    return Math.floor(

        100000 + Math.random() * 900000

    ).toString();

}
/*
==================================================
24 HOURS OF LE MANS
Forgot Password System
Part 3/5
==================================================
*/

// ==========================================
// SEND OTP
// ==========================================

sendOtpBtn.addEventListener("click", () => {

    const email = emailInput.value.trim().toLowerCase();

    // Email Empty

    if (!email) {

        showMessage(

            "warning",

            "Email Required",

            "Please enter your registered email."

        );

        return;

    }

    // Email Invalid

    if (!isValidEmail(email)) {

        showMessage(

            "error",

            "Invalid Email",

            "Please enter a valid email address."

        );

        return;

    }

    // Get Users

    const users = getUsers();

    // Check User Exists

    const user = users.find(

        u => u.email.toLowerCase() === email

    );

    if (!user) {

        showMessage(

            "error",

            "Account Not Found",

            "No account is registered with this email."

        );

        return;

    }

    // Generate OTP

    generatedOTP = generateOTP();

    console.log("Demo OTP:", generatedOTP);

    // Demo OTP Popup

    Swal.fire({

        icon: "info",

        title: "Demo Verification Code",

        html: `
            <h2 style="letter-spacing:4px;color:#E10600;">
                ${generatedOTP}
            </h2>
            <p>
                (Demo Project - In production this OTP
                will be sent to your email.)
            </p>
        `,

        confirmButtonColor: "#E10600"

    });

    // Enable Inputs

    otpInput.disabled = false;

    newPasswordInput.disabled = false;

    confirmPasswordInput.disabled = false;

    resetBtn.disabled = false;

    // Disable Email & Send OTP Button

    emailInput.readOnly = true;

    sendOtpBtn.disabled = true;

    sendOtpBtn.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        OTP Sent
    `;

});
/*
==================================================
24 HOURS OF LE MANS
Forgot Password System
Part 4/5
==================================================
*/

// ==========================================
// RESET PASSWORD
// ==========================================

forgotForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const otp = otpInput.value.trim();

    const newPassword = newPasswordInput.value.trim();

    const confirmPassword = confirmPasswordInput.value.trim();

    // OTP Check

    if (otp !== generatedOTP) {

        showMessage(

            "error",

            "Invalid Verification Code",

            "Please enter the correct 6-digit verification code."

        );

        return;

    }

    // Password Validation

    if (!isValidPassword(newPassword)) {

        showMessage(

            "warning",

            "Weak Password",

            "Password must be at least 8 characters long."

        );

        return;

    }

    // Password Match

    if (newPassword !== confirmPassword) {

        showMessage(

            "error",

            "Password Mismatch",

            "New Password and Confirm Password do not match."

        );

        return;

    }

    // Get Users

    const users = getUsers();

    const email = emailInput.value.trim().toLowerCase();

    // Find User

    const userIndex = users.findIndex(

        user => user.email.toLowerCase() === email

    );

    if (userIndex === -1) {

        showMessage(

            "error",

            "Account Not Found",

            "Unable to update password."

        );

        return;

    }

    // Update Password

    users[userIndex].password = newPassword;

    saveUsers(users);

    // Success

    Swal.fire({

        icon: "success",

        title: "Password Reset Successful",

        text: "Your password has been updated successfully.",

        confirmButtonColor: "#E10600"

    }).then(() => {

        window.location.href = "login.html";

    });

});
/*
==================================================
24 HOURS OF LE MANS
Forgot Password System
Part 5/5
==================================================
*/

// ==========================================
// OTP INPUT (ONLY NUMBERS)
// ==========================================

otpInput.addEventListener("input", function () {

    this.value = this.value.replace(/\D/g, "");

});

// ==========================================
// DISABLE COPY / PASTE IN OTP
// ==========================================

["copy", "cut", "paste"].forEach(event => {

    otpInput.addEventListener(event, function (e) {

        e.preventDefault();

    });

});

// ==========================================
// ENTER KEY SUPPORT
// ==========================================

document.addEventListener("keydown", function (e) {

    if (e.key !== "Enter") return;

    // If Send OTP button is active
    if (!resetBtn.disabled) return;

    if (
        document.activeElement === emailInput &&
        !sendOtpBtn.disabled
    ) {

        e.preventDefault();

        sendOtpBtn.click();

    }

});

// ==========================================
// AUTO FOCUS
// ==========================================

otpInput.addEventListener("input", function () {

    if (this.value.length === 6) {

        newPasswordInput.focus();

    }

});

newPasswordInput.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        e.preventDefault();

        confirmPasswordInput.focus();

    }

});

// ==========================================
// INITIAL STATE
// ==========================================

strengthFill.style.width = "0%";

strengthText.textContent = "Password Strength";

resetBtn.disabled = true;

otpInput.disabled = true;

newPasswordInput.disabled = true;

confirmPasswordInput.disabled = true;

// ==========================================
// CONSOLE
// ==========================================

console.log(
    "%c24 Hours of Le Mans - Forgot Password Loaded",
    "color:#E10600;font-size:14px;font-weight:bold;"
);