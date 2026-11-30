const form = document.querySelector('.register-form');
const passwordInput = form.elements.password;
const eyeButton = document.querySelector('.eye-btn');
const bars = document.querySelectorAll('.bar');
const strengthText = document.querySelector('.strength-text');
const error = document.querySelector('.error');

eyeButton.addEventListener('click', function () {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeButton.textContent = 'visibility';
    } else {
        passwordInput.type = 'password';
        eyeButton.textContent = 'visibility_off';
    }
});

passwordInput.addEventListener('input', function () {
    const length = passwordInput.value.length;
    let score = 0;
    let colorClass = 'bar-weak';
    let text = 'Слабый';

    if (length > 0) score = 1;
    if (length >= 6) score = 2;
    if (length >= 8) {
        score = 3;
        colorClass = 'bar-medium';
        text = 'Средний';
    }
    if (length >= 12) {
        score = 4;
        colorClass = 'bar-strong';
        text = 'Надёжный';
    }

    bars.forEach(function (bar, index) {
        bar.classList.remove('bar-weak', 'bar-medium', 'bar-strong');
        if (index < score) {
            bar.classList.add(colorClass);
        }
    });

    if (length === 0) {
        strengthText.textContent = 'Надежность';
    } else {
        strengthText.textContent = text;
    }
});

function showError(text) {
    error.textContent = text;
    error.classList.remove('hide');
}

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const email = form.elements.email.value.trim();
    const password = passwordInput.value;
    const district = form.elements.district.value.trim();

    if (name === '' || phone === '' || email === '') {
        showError('Заполни имя, телефон и email');
        return;
    }
    if (!email.includes('@')) {
        showError('В email должен быть знак @');
        return;
    }
    if (password.length < 8) {
        showError('Пароль должен быть не короче 8 знаков');
        return;
    }
    if (!form.elements.agree.checked) {
        showError('Поставь галочку согласия с условиями');
        return;
    }

    localStorage.setItem('userName', name);
    if (district !== '') {
        localStorage.setItem('userDistrict', district);
    }

    location.href = form.action;
});

document.querySelectorAll('.social-btn').forEach(function (button) {
    button.addEventListener('click', function () {
        location.href = '../profile/profile.html';
    });
});
