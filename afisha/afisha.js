const events = document.querySelectorAll('.event');
const filterButtons = document.querySelectorAll('.filter-btn');
const foundCount = document.querySelector('.found-count');
const emptyText = document.querySelector('.empty-text');
const searchInput = document.querySelector('.search-input');
const toast = document.querySelector('.toast');

let currentFilter = 'all';

function showEvents() {
    const search = searchInput.value.trim().toLowerCase();
    let count = 0;

    events.forEach(function (event) {
        const fitsFilter = currentFilter === 'all' || event.dataset.type.includes(currentFilter);

        const fitsSearch = event.textContent.toLowerCase().includes(search);

        if (fitsFilter && fitsSearch) {
            event.classList.remove('hide');
            count = count + 1;
        } else {
            event.classList.add('hide');
        }
    });

    foundCount.textContent = count + ' найдено';

    if (count === 0) {
        emptyText.classList.remove('hide');
    } else {
        emptyText.classList.add('hide');
    }
}

filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        filterButtons.forEach(function (btn) {
            btn.classList.remove('btn-accent');
        });
        button.classList.add('btn-accent');

        currentFilter = button.dataset.filter;
        showEvents();
    });
});

document.querySelector('.search-btn').addEventListener('click', function () {
    searchInput.classList.toggle('hide');
    searchInput.focus();
});

searchInput.addEventListener('input', showEvents);

let going = JSON.parse(localStorage.getItem('going') || 'null');

events.forEach(function (event) {
    const button = event.querySelector('.go-btn');
    const id = event.dataset.id;

    if (going === null) {
        if (button.classList.contains('btn-accent')) {
            saveGoing(id, true);
        }
    } else if (going.includes(id)) {
        button.classList.add('btn-accent');
    } else {
        button.classList.remove('btn-accent');
    }

    button.addEventListener('click', function () {
        const isGoing = button.classList.toggle('btn-accent');
        saveGoing(id, isGoing);
    });
});

function saveGoing(id, isGoing) {
    if (going === null) {
        going = [];
    }
    if (isGoing && !going.includes(id)) {
        going.push(id);
    }
    if (!isGoing) {
        going = going.filter(function (item) {
            return item !== id;
        });
    }
    localStorage.setItem('going', JSON.stringify(going));
}

function showToast(text) {
    toast.textContent = text;
    toast.classList.remove('hide');

    setTimeout(function () {
        toast.classList.add('hide');
    }, 2000);
}

document.querySelectorAll('.share-btn').forEach(function (button) {
    button.addEventListener('click', function () {
        navigator.clipboard.writeText(location.href);
        showToast('Ссылка скопирована');
    });
});

const guideModal = document.querySelector('.guide-modal');
const suggestModal = document.querySelector('.suggest-modal');
const suggestForm = document.querySelector('.suggest-form');
const suggestError = suggestModal.querySelector('.error');
const thanks = suggestModal.querySelector('.thanks');

document.querySelector('.guide-link').addEventListener('click', function (event) {
    event.preventDefault();
    guideModal.showModal();
});

document.querySelector('.open-suggest').addEventListener('click', function () {
    suggestForm.reset();
    suggestForm.classList.remove('hide');
    suggestError.classList.add('hide');
    thanks.classList.add('hide');
    suggestModal.showModal();
});

document.querySelectorAll('.close-modal').forEach(function (button) {
    button.addEventListener('click', function () {
        button.closest('dialog').close();
    });
});

suggestForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const title = suggestForm.elements.title.value.trim();
    const place = suggestForm.elements.place.value.trim();
    const date = suggestForm.elements.date.value.trim();

    if (title === '' || place === '' || date === '') {
        suggestError.classList.remove('hide');
        return;
    }

    suggestForm.classList.add('hide');
    thanks.classList.remove('hide');
});
