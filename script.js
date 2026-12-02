// Only the contact page contains a form. Other pages need no JavaScript.
const form = document.querySelector('#enquiry');
if (form) {
  const fields = document.querySelector('#fields');
  const status = document.querySelector('#status');
  const name = document.querySelector('#name');
  const message = document.querySelector('#message');
  const service = document.querySelector('#service');
  // Service links pass context through the URL, e.g. ?service=interiors.
  const requested = new URLSearchParams(location.search).get('service');
  if ([...service.options].some(option => option.value === requested)) {
    service.value = requested;
  }
  form.addEventListener('input', () => {
    name.setCustomValidity('');
    message.setCustomValidity('');
    status.textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    name.setCustomValidity(name.value.trim() ? '' : 'Please enter a name, not just spaces.');
    message.setCustomValidity(message.value.trim().length >= 10 ? '' : 'Please describe the project using at least 10 characters.');
    if (!form.reportValidity()) return;
    status.textContent = 'Demo complete. Your enquiry passed validation. Nothing was sent or saved, and no booking was made.';
    form.reset();
  });
  fields.disabled = false;
}
