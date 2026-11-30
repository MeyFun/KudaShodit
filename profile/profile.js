const toast = document.querySelector('.toast');

function showToast(text) {
    toast.textContent = text;
    toast.classList.remove('hide');

    setTimeout(function () {
        toast.classList.add('hide');
    }, 2000);
}

function showUser() {
    const name = localStorage.getItem('userName');
    const district = localStorage.getItem('userDistrict');

    if (name) {
        document.querySelector('.user-name').textContent = name;

        document.querySelectorAll('.user-letter').forEach(function (avatar) {
            avatar.textContent = name[0].toUpperCase();
        });
    }
    if (district) {
        document.querySelectorAll('.user-district').forEach(function (item) {
            item.textContent = district;
        });
    }
}

showUser();

const going = JSON.parse(localStorage.getItem('going') || 'null');
if (going !== null) {
    document.querySelector('.plans-count').textContent = going.length;
}

const editModal = document.querySelector('.edit-modal');
const qrModal = document.querySelector('.qr-modal');
const pillModal = document.querySelector('.pill-modal');

document.querySelectorAll('.close-modal').forEach(function (button) {
    button.addEventListener('click', function () {
        button.closest('dialog').close();
    });
});

document.querySelector('.open-qr').addEventListener('click', function () {
    qrModal.showModal();
});

const editForm = document.querySelector('.edit-form');
const editError = editForm.querySelector('.error');

document.querySelectorAll('.open-edit').forEach(function (button) {
    button.addEventListener('click', function (event) {
        event.preventDefault();

        editForm.elements.name.value = document.querySelector('.user-name').textContent;
        editForm.elements.district.value = document.querySelector('.user-district').textContent;
        editError.classList.add('hide');
        editModal.showModal();
    });
});

editForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = editForm.elements.name.value.trim();
    const district = editForm.elements.district.value.trim();

    if (name === '') {
        editError.classList.remove('hide');
        return;
    }

    localStorage.setItem('userName', name);
    if (district !== '') {
        localStorage.setItem('userDistrict', district);
    }
    showUser();
    editModal.close();
    showToast('Профиль сохранён');
});

document.querySelector('.share-btn').addEventListener('click', function () {
    navigator.clipboard.writeText(location.href);
    showToast('Ссылка скопирована');
});

const pills = document.querySelector('.pills');
const addPill = document.querySelector('.add-pill');
const pillsHint = document.querySelector('.pills-hint');
const editPills = document.querySelector('.edit-pills');
const pillForm = document.querySelector('.pill-form');
const pillError = pillForm.querySelector('.error');

editPills.addEventListener('click', function (event) {
    event.preventDefault();
    const editing = pills.classList.toggle('editing');
    pillsHint.classList.toggle('hide');
    if (editing) {
        editPills.textContent = 'Готово';
    } else {
        editPills.textContent = 'Настроить';
    }
});

pills.addEventListener('click', function (event) {
    const pill = event.target.closest('.pill');
    if (pill && pill !== addPill && pills.classList.contains('editing')) {
        pill.remove();
    }
});

addPill.addEventListener('click', function () {
    pillForm.reset();
    pillError.classList.add('hide');
    pillModal.showModal();
});

pillForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const title = pillForm.elements.title.value.trim();
    if (title === '') {
        pillError.classList.remove('hide');
        return;
    }

    const pill = document.createElement('div');
    pill.classList.add('pill');
    pill.textContent = title;
    pills.insertBefore(pill, addPill);
    pillModal.close();
});

const friendGoButton = document.querySelector('.go-btn');
friendGoButton.addEventListener('click', function () {
    friendGoButton.classList.toggle('btn-accent');
});

document.querySelectorAll('.switch').forEach(function (toggle) {
    const key = 'setting-' + toggle.dataset.setting;
    const text = toggle.parentElement.querySelector('.setting-text');

    function render(isOn) {
        if (isOn) {
            toggle.classList.remove('off');
            text.textContent = toggle.dataset.on;
        } else {
            toggle.classList.add('off');
            text.textContent = toggle.dataset.off;
        }
    }

    render(localStorage.getItem(key) !== 'off');

    toggle.addEventListener('click', function () {
        const isOff = toggle.classList.toggle('off');
        if (isOff) {
            localStorage.setItem(key, 'off');
        } else {
            localStorage.setItem(key, 'on');
        }
        render(!isOff);
    });
});

const syncButton = document.querySelector('.sync-btn');

function renderSync() {
    if (localStorage.getItem('sync') === 'off') {
        syncButton.textContent = 'Подключить';
    } else {
        syncButton.textContent = 'Подключено ✓';
    }
}

renderSync();

syncButton.addEventListener('click', function () {
    if (localStorage.getItem('sync') === 'off') {
        localStorage.setItem('sync', 'on');
    } else {
        localStorage.setItem('sync', 'off');
    }
    renderSync();
});

document.querySelector('.support-link').addEventListener('click', function (event) {
    event.preventDefault();
    showToast('Скоро ответим в Telegram');
});

document.querySelector('.logout-link').addEventListener('click', function () {
    localStorage.removeItem('userName');
    localStorage.removeItem('userDistrict');
});
