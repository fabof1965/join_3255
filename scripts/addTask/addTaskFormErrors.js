import {
    setDateInputMinimum,
    validateDateInput,
    validateRequiredInput
} from '../shared/inputValidation.js';

const taskFieldErrorIds = {
    taskTitleInput: 'task-title-error',
    taskDueDate: 'task-due-date-error',
    taskCategorySelect: 'task-category-error'
};

document.querySelectorAll('input[type="date"]').forEach(setDateInputMinimum);

function prepareDateInput(event) {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.type === 'date') {
        setDateInputMinimum(input);
    }
}

document.addEventListener('pointerdown', prepareDateInput, true);
document.addEventListener('focusin', prepareDateInput, true);

document.addEventListener('input', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== 'date') return;
    const errorFieldId = taskFieldErrorIds[input.id];
    if (!errorFieldId) return;

    document.getElementById(errorFieldId).textContent = '';
    input.setAttribute('aria-invalid', 'false');
});

document.addEventListener('submit', (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.matches('#add-task-form')) return;
    const dateInput = form.querySelector('input[type="date"]');
    if (!dateInput) return;

    setDateInputMinimum(dateInput);
    if (dateInput.value && dateInput.value < dateInput.min) {
        validateDateInput(dateInput.id, taskFieldErrorIds[dateInput.id]);
        event.preventDefault();
        event.stopPropagation();
    }
}, true);

document.addEventListener('blur', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement || input instanceof HTMLSelectElement)) return;
    const errorFieldId = taskFieldErrorIds[input.id];
    if (!errorFieldId || !input.closest('#add-task-form')) return;
    if (input.type === 'date') {
        validateDateInput(input.id, errorFieldId);
    } else {
        validateRequiredInput(input.id, errorFieldId);
    }
}, true);
