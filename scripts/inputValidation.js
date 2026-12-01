import { setLoginErrorText } from "./loginErrors.js";

const requiredMsg = "This field is required.";
const invalidEmailMsg = "Please enter a valid email address.";
const invalidPhoneMsg = "Please enter a valid phone number.";
const pwTooShortMsg = "Password should be at least 6 characters.";
const pwMismatchMsg = "Passwords do not match.";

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

/**
 * @description Validates the name input.
 * @returns {boolean} True if the name is filled in, otherwise false.
 */
export function validateNameInput() {
    const input = document.getElementById('signup-name-input');
    const valid = Boolean(input.value.trim());
    setInputFieldFeedback(input, 'signup-name-err-msg', valid ? '' : requiredMsg);
    return valid;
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
 * @description Validates that a required input, select, or textarea has a value.
 * @param {string} inputId
 * @param {string} errorFieldId
 * @param {string|null} borderId
 * @returns {boolean} True if the field has a value.
 */
export function validateRequiredInput(inputId, errorFieldId, borderId = null) {
    const input = document.getElementById(inputId);
    const errorField = document.getElementById(errorFieldId);
    const valid = input.type === 'checkbox' ? input.checked : Boolean(input.value.trim());
    const message = valid ? '' : requiredMsg;
    errorField.textContent = message;
    errorField.classList.toggle('visibility-hidden', !message);
    if (borderId) {
        document.getElementById(borderId).classList.toggle('error-message-border-bottom', Boolean(message));
    }
    return valid;
}

/**
 * @description Validates that the phone input is filled in.
 * @param {string} phoneInputId - Input for the phonenumber.
 * @param {string} errorFieldId - ID of the error message.
 * @returns {boolean} True if the phone number is filled in, otherwise false.
 */
export function validatePhoneInput(phoneInputId, errorFieldId) {
    const input = document.getElementById(phoneInputId);
    const value = input.value.trim();
    const valid = /^\+?(?=(?:\D*\d){7,15}\D*$)[\d\s()./-]+$/.test(value);
    let message = '';
    if (!value) message = requiredMsg;
    else if (!valid) message = invalidPhoneMsg;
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
    if (inputId === 'signup-password') {
        const confirmInput = document.getElementById('confirm-password');
        if (confirmInput.value) validateConfirmPasswordInput();
    } else if (inputId === 'login-password') {
        valid = Boolean(value)
        if (value === "") message = requiredMsg;
        if (valid) message = '';
    }
    setInputFieldFeedback(input, passwordFieldId, message);
    return valid;
}

/**
 * @description Validates that the confirmation password is filled in and matches.
 * @returns {boolean} True if both passwords match.
 */
export function validateConfirmPasswordInput() {
    const passwordInput = document.getElementById('signup-password');
    const confirmInput = document.getElementById('confirm-password');
    const value = confirmInput.value;
    const valid = Boolean(value) && value === passwordInput.value;
    let message = '';
    if (!value) message = requiredMsg;
    else if (value !== passwordInput.value) message = pwMismatchMsg;
    setInputFieldFeedback(confirmInput, 'invalid-pw-confirm-msg', message);
    return valid;
}