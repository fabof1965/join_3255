// import { isUserInputValid } from './login.js'

const wrongEmail = "Check your email and password. Please try again.";
const enterLoginEmailMsg = "Please enter your email.";
const enterLoginPwMsg = "Please enter your password.";

/**
 * Validates the login inputs on form submit and shows the matching
 * error messages below the fields.
 * @param {SubmitEvent} event - The submit event of the login form.
 */
export function showErrorMessageForLogin(event) {
    if (event.submitter !== document.getElementById("login-btn") || !document.getElementById('email')) return;
    const emailErrMsg = document.getElementById('email-err-msg');
    const passwordErrMsg = document.getElementById('login-password-err-msg');
    const emptyEmailInput = !document.getElementById('email').value.trim();
    const emptyPasswordInput = !document.getElementById('login-password').value.trim();
    setBorderColor();
    if (emptyEmailInput || emptyPasswordInput) {
        setLoginErrorText(emailErrMsg, emptyEmailInput ? enterLoginEmailMsg : '');
        setLoginErrorText(passwordErrMsg, emptyPasswordInput ? enterLoginPwMsg : '')
    } else {
        setLoginErrorText(emailErrMsg, '');
        setLoginErrorText(passwordErrMsg, wrongEmail);
    }

}

/**
 * Highlights the border of the invalid login inputs.
 * An empty field is marked individually; if both are filled, both are marked.
 */
function setBorderColor() {
    const email = document.getElementById('email');
    const password = document.getElementById('login-password');
    const emptyEmail = !email.value.trim();
    const emptyPassword = !password.value.trim();
    const bothFilled = !emptyEmail && !emptyPassword;
    email.closest('.input-content-container').classList.toggle('error-message-border-bottom', emptyEmail || bothFilled);
    password.closest('.input-content-container').classList.toggle('error-message-border-bottom', emptyPassword || bothFilled);
}

/**
 * Sets the error message text and shows or hides the message element.
 * @param {HTMLElement} element - The element that displays the error message below an input field.
 * @param {string} text - The error message to display. An empty string hides the element.
 */
export function setLoginErrorText(element, text) {
    element.textContent = text;
    element.classList.toggle('visibility-hidden', !text);
}

/**
 * @description Hides the login error messages and removes the red bottom border from the input fields.
 * @param {string} inputId - The id of the input field the user is typing in.
 * @param {string} errMsgId - The id of the error message element below that field.
 */
export function hideLoginErrors(inputId, errMsgId) {
    const input = document.getElementById(inputId);
    input.closest('.input-content-container').classList.remove('error-message-border-bottom');
    document.getElementById(errMsgId).classList.add('visibility-hidden');
}