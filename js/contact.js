// Contact form: validates the fields and sends them to the form's action URL

const contactForm = document.querySelector('#contact-form');
const formMessage = document.querySelector('.form-message');

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = `form-message is-${type}`;
}

contactForm.addEventListener('input', (event) => {
  event.target.classList.remove('is-invalid');
});

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const fields = [...contactForm.querySelectorAll('input, textarea')];
  fields.forEach((field) => {
    field.value = field.value.trim();
    field.classList.toggle('is-invalid', !field.checkValidity());
  });

  const firstInvalid = fields.find((field) => !field.checkValidity());
  if (firstInvalid) {
    showMessage('Please fill in all fields correctly.', 'error');
    firstInvalid.focus();
    return;
  }

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
    });
    if (!response.ok) throw new Error(`Server responded with ${response.status}`);
    showMessage('Your message has been sent.', 'success');
    contactForm.reset();
  } catch (error) {
    showMessage('An error occurred and your message could not be sent.', 'error');
  }
});
