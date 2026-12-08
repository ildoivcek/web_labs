const API_URL = 'http://127.0.0.1:5000/rabbits';

let rabbits = [];
let displayedRabbits = [];
let searchQuery = '';

const grid = document.getElementById('rabbits-grid');
const searchInput = document.getElementById('searchInput');
const sortToggle = document.getElementById('sortToggle');
const totalDisplay = document.getElementById('totalDisplay');

function renderCards(data) {
    const cardsHTML = data.map(rabbit => `
        <div class="card">
            <h3>${rabbit.name}</h3>
            <p>${rabbit.breed}</p>
            <p>Age: ${rabbit.age}</p>
            <p>Carrots per day: ${rabbit.diet}</p>
            <button onclick="openEdit(${rabbit.id})">Edit</button>
        </div>
    `).join('');

    grid.innerHTML = '';
    grid.insertAdjacentHTML('beforeend', cardsHTML);
}

function updateView() {
    let result = rabbits.filter(rabbit => rabbit.name.toLowerCase().includes(searchQuery));

    if (sortToggle.checked) {
        result.sort((a, b) => b.diet - a.diet);
    }

    displayedRabbits = result;
    renderCards(result);
    totalDisplay.textContent = '?';
}

// читання рід (гет запит на бекенд)
async function fetchRabbits() {
    try {
        const response = await fetch(API_URL);
        rabbits = await response.json();
        updateView();
    } catch (error) {
        console.error('Error fetching data from server!', error);
    }
}

document.getElementById('searchBtn').addEventListener('click', () => {
    searchQuery = searchInput.value.toLowerCase();
    updateView();
});

document.getElementById('clearBtn').addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    updateView();
});

sortToggle.addEventListener('change', updateView);

document.getElementById('countBtn').addEventListener('click', () => {
    const total = displayedRabbits.reduce((sum, rabbit) => sum + rabbit.diet, 0);
    totalDisplay.textContent = total;
});

// перехід на іншу сторінку для редагування
window.openEdit = function(id) {
    window.location.href = `create.html?editId=${id}`;
};

//  запит до сервера при відкритті сторінки
fetchRabbits();