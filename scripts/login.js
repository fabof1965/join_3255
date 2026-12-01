import { signInWithEmailAndPassword, signInAnonymously } from 'https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js';
import { ref, get } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-database.js";
import { auth, db } from "./firebaseInit.js";
import { addSignupContent } from "./signup.js";
import { showErrorMessageForLogin, hideLoginErrors } from './loginErrors.js'
import { validateEmailInput, validatePasswordInput } from './inputValidation.js'

document.addEventListener("DOMContentLoaded", () => initLoginEventListeners());
document.getElementById('show-sign-up-btn').addEventListener('click', () => {
    addSignupContent();
});

/**
 * @description Initializes all event listeners for the login form.
 * Contains the listeners for the password field, the login field and the form submission.
 */
export function initLoginEventListeners() {
    initPasswordToggleEventListeners();
    initLoginInputEventListeners();
    initEventListenersForLoginForm();
}

/**
 * @description Handles the login form submission.
 * @param {Event} event - Login form submission event.
 */
export function initPasswordToggleEventListeners() {
    getLoginPasswordFieldObjects().forEach((field) => {
        if (!field.input || !field.icon || !field.togglePasswordVisibility) return;
        field.input.addEventListener('input', () => handleEmptyPasswordInput(field));
        field.togglePasswordVisibility.addEventListener('click', () => togglePasswordVisibility(field));
    });
}

/**
 * @description Adds an input event listener for the email and password input fields.
 * Each input clears the current error message.
 */
export function initLoginInputEventListeners() {
    const emailInput = document.getElementById('email');
    const loginPasswordInput = document.getElementById('login-password');
    emailInput.addEventListener('blur', () => validateEmailInput('email', 'email-err-msg'));
    loginPasswordInput.addEventListener('blur', () => validatePasswordInput('login-password', 'login-password-err-msg'));
    emailInput.addEventListener('input', () => hideLoginErrors('email', 'email-err-msg'));
    loginPasswordInput.addEventListener('input', () => hideLoginErrors('login-password', 'login-password-err-msg'));
}

/**
 * @description Initializes the eventlisteners for the login form.
 */
function initEventListenersForLoginForm() {
    const loginForm = document.getElementById('auth-form');
    handleLoginOnSubmit(loginForm);
}

/**
 * @description Handles the submit event of the login form.
 * @param {SubmitEvent} event - Submit event of the login form.
 */
function submitHandler(event) {
    event.preventDefault();
    const loginButton = document.getElementById("login-btn");
    const guestLoginButton = document.getElementById("guest-login-btn");
    if (event.submitter === loginButton) {
        userLogin(event);
    }
    if (event.submitter === guestLoginButton) {
        logInGuestUser();
    }
}

/**
 * @description Validates the email and password inputs of the login form and shows error messages for invalid fields.
 * @returns {boolean} True if both email and password are valid, otherwise false.
 */
export function isUserInputValid() {
    const emailInputOk = validateEmailInput('email', 'email-err-msg');
    const passwordOk = validatePasswordInput('login-password', 'login-password-err-msg');
    if (emailInputOk && passwordOk) {
        return true;
    } else {
        return false;
    }
}

/**
 * @description Adds a submit event listener to the login form.
 * @param {HTMLFormElement} loginForm - The login form element.
 */
function handleLoginOnSubmit(loginForm) {
    loginForm.addEventListener('submit', (event) => {
        submitHandler(event);
    });
}

/**
 * @description Logs in the user with the form data and redirects to the summary page.
 * Shows an error message if the login fails.
 * @param {SubmitEvent} event - Submit event of the login form.
 * @returns {Promise<void>}
 */
export async function userLogin(event) {
    let userCredential;
    try {
        userCredential = await signInWithEmailAndPassword(auth, document.getElementById('email').value, document.getElementById('login-password').value);
    } catch (error) {
        return showErrorMessageForLogin(event);
    }
    let userData = {};
    const snapshot = await get(ref(db, 'users/' + userCredential.user.uid));
    if (snapshot.exists()) {
        userData = snapshot.val();
    }
    storeLoggedInUser({ name: userData.name, email: userCredential.user.email }); hideLoginErrors();
    document.getElementById('auth-form').reset();
    window.location.href = './pages/summary.html';
}

/**
 * @description Saves the name and email adress of the logged-in user in the local storage.
 * If no name is given, the part of the email before the "@" is used instead.
 * @param {object} user - The logged-in user.
 * @param {string} [user.name] - Name of the user.
 * @param {string} user.email  - Email of the user.
 */
function storeLoggedInUser(user) {
    const userName = user.name;
    localStorage.setItem('name', userName);
    localStorage.setItem('email', user.email);
}

/**
 * @description Logs in guest user anonymously, saves the name "Guest" in the local storage
 * and redirects to the summary page.
 * @async
 */
async function logInGuestUser() {
    const loginForm = document.getElementById('auth-form');
    try {
        await signInAnonymously(auth);
    } catch (error) {
        console.error('Guest login failed', error);
        return;
    }
    localStorage.setItem('name', 'Guest');
    localStorage.removeItem('email');
    hideLoginErrors();
    loginForm.reset();
    window.location.href = './pages/summary.html';
}

/**
 * @description Creates the password field object of the login form.
 * @returns {Array<Object>} Array with the login password field object.
 */
function getLoginPasswordFieldObjects() {
    return [
        createPasswordFieldObject('login-password', 'login-password-toggle-icon'),
        createPasswordFieldObject('signup-password', 'signup-password-toggle-icon'),
        createPasswordFieldObject('confirm-password', 'confirm-password-toggle-icon')
    ];
}

/**
 * @description Collects the input, icon and toggle button of a password field.
 * @param {string} inputId - ID of the password input field.
 * @param {string} iconId - ID of the toggle icon.
 * @returns {{input: HTMLInputElement|null, icon: HTMLImageElement|null, togglePasswordVisibility: HTMLButtonElement|null}} Object with the three elements, `null` if not found.
 */
function createPasswordFieldObject(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    let btnTogglePasswordVisibility = null;
    if (icon) {
        btnTogglePasswordVisibility = icon.closest('.password-toggle');
    } else {
        btnTogglePasswordVisibility = document.querySelector(`.password-toggle[data-password-toggle-for="${inputId}"]`) || null;
    }
    return { input: input, icon: icon, togglePasswordVisibility: btnTogglePasswordVisibility }
}

/**
 * @description Sets the icon in the password field to reflect the field's current state.
 * Shows a lock icon if the field is empty, otherwise the show/hide icon.
 * @param {object} field - Password field object.
 * @param {HTMLInputElement} field.input - Password input Element.
 */
function handleEmptyPasswordInput(field) {
    if (field.input.value === "") return setPasswordIcon(field, "./assets/icons/lock.svg", "lock-img", "Show password");
    const visible = field.input.type === "text";
    setPasswordIcon(field,
        visible ? './assets/icons/visibility_off.svg' : "./assets/icons/visibility.svg",
        visible ? "hide password" : "show password",
        visible ? "Hide password" : "Show password");
}

/**
 * @description Toggles the icon and the aria-label of a password field's visibility toggle.
 * @param {object} field - Password field object.
 * @param {HTMLImageElement} field.icon - Icon image of the visibility toggle.
 * @param {HTMLButtonElement} field.togglePasswordVisibility - Button that toggles the password visibility.
 * @param {string} source - Path of the icon image.
 * @param {string} alt - Alt text of the icon image.
 * @param {string} label - Aria-label text of the toggle button.
 */
function setPasswordIcon(field, source, alt, label) {
    field.icon.src = source;
    field.icon.alt = alt;
    field.togglePasswordVisibility.setAttribute("aria-label", label);
}

/**
 * @description Shows or hides the password and changes the icon.
 * @param {object} field - Password field object.
 * @param {HTMLInputElement} field.input - Password input Element.
 */
function togglePasswordVisibility(field) {
    if (field.input.type === "password") {
        field.input.type = "text";
        setPasswordIcon(field, "./assets/icons/visibility_off.svg", "hide password", "Hide password");
    } else {
        field.input.type = "password";
        setPasswordIcon(field, "./assets/icons/visibility.svg", "show password", "Show password");
    }
}