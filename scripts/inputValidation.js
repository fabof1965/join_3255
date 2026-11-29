import { setLoginErrorText } from "./loginErrors.js";

const requiredMsg = "This field is required.";
const invalidEmailMsg = "Please enter a valid email address.";
const pwTooShortMsg = "Password should be at least 6 characters.";

/**
 * @description Updates the error message and border for one signup input.
 * @param {HTMLInputElement} input
 * @param {string} errorMessageId
 * @param {string} message
 */
export function setInputFieldFeedback(input, errorMessageId, message) {
    input.closest('.input-content-container').classList.toggle('error-message-border-bottom', Boolean(message));
    setLoginErrorText(document.getElementById(errorMessageId), message);
}

export function validateEmailInput(emailInputId, errorFieldId) {
    const input = document.getElementById(emailInputId);
    const value = input.value.trim();
    const valid = Boolean(value) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    const message = !value ? requiredMsg : valid ? '' : invalidEmailMsg;
    setInputFieldFeedback(input, errorFieldId, message);
    return valid;
}

/**
 * @description Validates the password input.
 * @returns {boolean} True if the password is filled in and at least 6 characters long.
 */
export function validatePasswordInput(inputId, passwordFieldId) {
    const input = document.getElementById(inputId);
    const value = input.value;
    let valid = Boolean(value) && value.length >= 6;
    let message = !value ? requiredMsg : valid ? '' : pwTooShortMsg;
    if (inputId === "signup-password") {
        const confirmInput = document.getElementById('confirm-password');
        if (confirmInput.value) validateConfirmPasswordInput();
    } else if (inputId === "login-password"){
        valid = Boolean(value)
        if (value === "") message = requiredMsg;
        if (valid ) message = "";
    }
    setInputFieldFeedback(input, passwordFieldId, message);
    return valid;
}
