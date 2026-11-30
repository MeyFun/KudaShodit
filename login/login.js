const form = document.querySelector('.login-form');
const loginInput = form.elements.login;
const passwordInput = form.elements.password;
const error = document.querySelector('.error');
const forgotText = document.querySelector('.forgot-text');
const eyeButton = document.querySelector('.eye-btn');

document.querySelector('.quick-input').addEventListener('click', function () {
    loginInput.value = '+7 ';
    loginInput.focus();
});

eyeButton.addEventListener('click', function () {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeButton.textContent = 'visibility';
    } else {
        passwordInput.type = 'password';
        eyeButton.textContent = 'visibility_off';
    }
});

document.querySelector('.forgot-link').addEventListener('click', function (event) {
    event.preventDefault();

    if (loginInput.value.trim() === '') {
        error.textContent = 'Сначала введи телефон или email';
        error.classList.remove('hide');
        forgotText.classList.add('hide');
    } else {
        error.classList.add('hide');
        forgotText.classList.remove('hide');
    }
});

form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (loginInput.value.trim() === '' || passwordInput.value.trim() === '') {
        error.textContent = 'Заполни телефон или email и пароль';
        error.classList.remove('hide');
        return;
    }

    location.href = form.action;
});

document.querySelectorAll('.social-btn').forEach(function (button) {
    button.addEventListener('click', function () {
        location.href = '../profile/profile.html';
    });
});
