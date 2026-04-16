const sendBtn = document.getElementById('sendBtn');

sendBtn.addEventListener('click', () => {
  const username = document.getElementById('username');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const confirm = document.getElementById('confirm');

  let isValid = true;

  // Username
  if (username.value.trim() === '') {
    setInvalid(username, 'username-icon', 'username-error', 'Username cannot be blank');
    isValid = false;
  } else {
    setValid(username, 'username-icon', 'username-error');
  }

  // Email
  if (email.value.trim() === '') {
    setInvalid(email, 'email-icon', 'email-error', 'Email cannot be blank');
    isValid = false;
  } else if (!email.value.includes('@')) {
    setInvalid(email, 'email-icon', 'email-error', 'Email is not valid');
    isValid = false;
  } else {
    setValid(email, 'email-icon', 'email-error');
  }

  // Password
  if (password.value.trim() === '') {
    setInvalid(password, 'password-icon', 'password-error', 'Password cannot be blank');
    isValid = false;
  } else if (password.value.length < 6) {
    setInvalid(password, 'password-icon', 'password-error', 'Password must be at least 6 characters');
    isValid = false;
  } else {
    setValid(password, 'password-icon', 'password-error');
  }

  // Confirm password
  if (confirm.value.trim() === '') {
    setInvalid(confirm, 'confirm-icon', 'confirm-error', 'Password cannot be blank');
    isValid = false;
  } else if (confirm.value !== password.value) {
    setInvalid(confirm, 'confirm-icon', 'confirm-error', 'Passwords do not match');
    isValid = false;
  } else {
    setValid(confirm, 'confirm-icon', 'confirm-error');
  }

  if (isValid) {
    alert('Form submitted successfully!');
  }
});

function setInvalid(input, iconId, errorId, message) {
  input.classList.add('invalid');
  input.classList.remove('valid');
  document.getElementById(iconId).textContent = '❗';
  const error = document.getElementById(errorId);
  error.textContent = message;
  error.classList.add('visible');
}

function setValid(input, iconId, errorId) {
  input.classList.add('valid');
  input.classList.remove('invalid');
  document.getElementById(iconId).textContent = '✅';
  document.getElementById(errorId).classList.remove('visible');
}