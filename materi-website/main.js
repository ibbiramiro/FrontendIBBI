// Toggle show/hide password
function setupPasswordToggles() {
  document.querySelectorAll('.input-password').forEach(function(wrapper) {
    const input = wrapper.querySelector('input');
    const toggle = wrapper.querySelector('.toggle-password');
    toggle.textContent = input.type === 'password' ? 'Show' : 'Hide';
    toggle.addEventListener('click', function () {
      if (input.type === 'password') {
        input.type = 'text';
        toggle.textContent = 'Hide';
      } else {
        input.type = 'password';
        toggle.textContent = 'Show';
      }
      input.focus();
    });
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function checkPasswordCriteria(password) {
  return [
    /[A-Za-z]/.test(password), // One letter
    /[0-9]/.test(password),    // One number
    /[^A-Za-z0-9]/.test(password), // One special character
    password.length >= 9       // 9 or more characters
  ];
}

function setupFormValidation() {
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('registerEmail').value.trim();
      const password = document.getElementById('registerPassword').value;
      const emailError = document.getElementById('emailError');
      const passwordCriteria = document.getElementById('passwordCriteria');
      let valid = true;
      // Email validation
      if (!validateEmail(email)) {
        emailError.textContent = 'Please enter your email address';
        emailError.style.display = 'block';
        valid = false;
      } else {
        emailError.textContent = '';
        emailError.style.display = 'none';
      }
      // Password criteria
      const criteria = checkPasswordCriteria(password);
      const criteriaText = [
        'One letter',
        'One number',
        'One special character',
        '9 or more characters'
      ];
      let criteriaHtml = '';
      let allCriteria = true;
      for (let i = 0; i < criteria.length; i++) {
        if (!criteria[i]) {
          criteriaHtml += `<li class='error'>&#10005; ${criteriaText[i]}</li>`;
          allCriteria = false;
        }
      }
      if (!allCriteria) {
        passwordCriteria.innerHTML = criteriaHtml;
        passwordCriteria.style.display = 'block';
        valid = false;
      } else {
        passwordCriteria.innerHTML = '';
        passwordCriteria.style.display = 'none';
      }
      if (valid) {
        alert('Registration successful! (Demo only)');
        registerForm.reset();
      }
    });
  }
  // Login form tetap seperti sebelumnya
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;
      const emailError = document.getElementById('loginEmailError');
      const passwordError = document.getElementById('loginPasswordError');
      let valid = true;
      // Email validation
      if (!validateEmail(email)) {
        emailError.textContent = 'Please enter your email address';
        emailError.style.display = 'block';
        valid = false;
      } else {
        emailError.textContent = '';
        emailError.style.display = 'none';
      }
      // Password validation
      if (!password) {
        passwordError.textContent = 'Please enter your password';
        passwordError.style.display = 'block';
        valid = false;
      } else {
        passwordError.textContent = '';
        passwordError.style.display = 'none';
      }
      if (valid) {
        alert('Login successful! (Demo only)');
        loginForm.reset();
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', function() {
  setupPasswordToggles();
  setupFormValidation();
});
