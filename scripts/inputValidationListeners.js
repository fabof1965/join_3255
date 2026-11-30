import {
    validateEmailInput,
    validatePhoneInput,
    validateRequiredInput
} from './inputValidation.js';

const contactFieldListeners = [
    {
        inputId: 'name',
        addListener: () => validateRequiredInput('name', 'name-err-msg', 'wrong-name-border')
    },
    {
        inputId: 'email',
        addListener: () => validateEmailInput('email', 'email-err-msg')
    },
    {
        inputId: 'phone',
        addListener: () => validatePhoneInput('phone', 'phone-err-msg')
    },
    {
        inputId: 'existing-contact-name',
        addListener: () => validateRequiredInput(
            'existing-contact-name',
            'existing-contact-name-err-msg',
            'existing-contact-wrong-name-border'
        )
    },
    {
        inputId: 'existing-contact-email',
        addListener: () => validateEmailInput('existing-contact-email', 'existing-contact-email-err-msg')
    },
    {
        inputId: 'existing-contact-phone',
        addListener: () => validatePhoneInput('existing-contact-phone', 'existing-contact-phone-err-msg')
    }
];

contactFieldListeners.forEach(({ inputId, addListener }) => {
    const input = document.getElementById(inputId);
    if (input) input.addEventListener('blur', addListener);
});

const taskFieldErrorIds = {
    taskTitleInput: 'task-title-error',
    taskDueDate: 'task-due-date-error',
    taskCategorySelect: 'task-category-error'
};

document.addEventListener('blur', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement || input instanceof HTMLSelectElement)) return;
    const errorFieldId = taskFieldErrorIds[input.id];
    if (!errorFieldId || !input.closest('#add-task-form')) return;
    validateRequiredInput(input.id, errorFieldId);
}, true);
