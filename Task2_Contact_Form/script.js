const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const subjectError = document.getElementById('subjectError');
const messageError = document.getElementById('messageError');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener('submit', function(e) {
  let valid = true;
  nameError.textContent = '';
  emailError.textContent = '';
  subjectError.textContent = '';
  messageError.textContent = '';

  if (!nameInput.value.trim()) {
    nameError.textContent = 'Full Name is required.';
    valid = false;
  }
  if (!emailInput.value.trim()) {
    emailError.textContent = 'Email is required.';
    valid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    emailError.textContent = 'Enter a valid email.';
    valid = false;
  }
  if (!subjectInput.value.trim()) {
    subjectError.textContent = 'Subject is required.';
    valid = false;
  }
  if (!messageInput.value.trim()) {
    messageError.textContent = 'Message is required.';
    valid = false;
  }
  if (!valid) {
    e.preventDefault();
  } else {
    alert('Message sent!');
    form.reset();
    e.preventDefault();
  }
});
