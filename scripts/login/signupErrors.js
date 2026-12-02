import { setInputFieldFeedback, validateEmailInput, validatePasswordInput, validateNameInput, validateConfirmPasswordInput } from '../shared/inputValidation.js';

const emailInUse = "Email already in use.";

/**
 * @description Adds an input event listener for the input fields from the registration.
 */
export function initRegistrationInputEventListeners() {
    const nameInput = document.getElementById('signup-name-input');
    const emailInput = document.getElementById('email-signup');
    const passwordInput = document.getElementById('signup-password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    nameInput.addEventListener('input', hideInputErrorMessage);
    nameInput.addEventListener('blur', validateNameInput);
    emailInput.addEventListener('input', hideInputErrorMessage);
    emailInput.addEventListener('blur', () => validateEmailInput('email-signup', 'invalid-email-msg'));
    passwordInput.addEventListener('input', hideInputErrorMessage);
    passwordInput.addEventListener('blur', () => validatePasswordInput('signup-password', 'signup-password-err-msg'));
    confirmPasswordInput.addEventListener('input', hideInputErrorMessage);
    confirmPasswordInput.addEventListener('blur', validateConfirmPasswordInput);
}

/**
 * @description Displays an error message and a red border whenever the email address is already in use.
 * @param {boolean} emailExists True if email already exists, otherwise false.
 */
export function setEmailExistsFeedback(emailExists) {
    const border = document.getElementById('invalid-email-border-bottom');
    const message = document.getElementById('invalid-email-msg');
    border.classList.toggle('error-message-border-bottom', emailExists);
    if (emailExists) message.textContent = emailInUse;
    message.classList.toggle('visibility-hidden', !emailExists);
}

/**
 * @description Hides the error message and removes the red border of the input field when the user types into it.
 * @param {Event} event - The input event of the field the user is typing in.
 */
function hideInputErrorMessage(event) {
    const wrapper = event.currentTarget.closest('.input-wrapper');
    wrapper.querySelector('.input-content-container').classList.remove('error-message-border-bottom');
    const errMsg = wrapper.querySelector('.error-msg');
    if (errMsg) errMsg.classList.add('visibility-hidden');
}

/**
 * @description Shows an error message if the privacy policy checkbox is not checked.
 */
export function acceptPrivacyPolicy() {
    const checkboxSignup = document.getElementById('checkbox');
    const errorMsg = document.getElementById('privacy-policy-error-msg');
    if (checkboxSignup.checked) {
        errorMsg.classList.add('visibility-hidden');
    } else {
        errorMsg.classList.remove('visibility-hidden');
    }
}

/**
 * @description Resets the privacy policy checkbox error message.
 */
export function resetPrivacyPolicyCheckboxError() {
    const errorMsg = document.getElementById('privacy-policy-error-msg');
    errorMsg.classList.add('visibility-hidden');
}
