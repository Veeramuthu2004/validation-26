const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const successMsg = document.getElementById("success");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    // Name Validation
    if(nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
        isValid = false;
    } else {
        showSuccess(nameInput);
    }

    // Email Validation
    if(emailInput.value.trim() === "") {
        showError(emailInput, "Email is required");
        isValid = false;
    } else if(!validateEmail(emailInput.value)) {
        showError(emailInput, "Enter valid email");
        isValid = false;
    } else {
        showSuccess(emailInput);
    }

    // Password Validation
    if(passwordInput.value.length < 6) {
        showError(passwordInput, "Password must be at least 6 characters");
        isValid = false;
    } else {
        showSuccess(passwordInput);
    }

    // Confirm Password Validation
    if(confirmPasswordInput.value !== passwordInput.value) {
        showError(confirmPasswordInput, "Passwords do not match");
        isValid = false;
    } else {
        showSuccess(confirmPasswordInput);
    }

    if(isValid) {
        successMsg.textContent = "Form Submitted Successfully!";
        form.reset();

        document.querySelectorAll("input").forEach(input => {
            input.classList.remove("success");
        });
    }
});

function showError(input, message) {
    const parent = input.parentElement;
    const error = parent.querySelector(".error");

    error.textContent = message;
    input.classList.add("error");
    input.classList.remove("success");
}

function showSuccess(input) {
    const parent = input.parentElement;
    const error = parent.querySelector(".error");

    error.textContent = "";
    input.classList.add("success");
    input.classList.remove("error");
}

function validateEmail(email) {
    const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}