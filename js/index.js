// Беремо дані з пам'яті, або якщо там пусто - створюємо стартових
let rabbits = JSON.parse(localStorage.getItem('rabbits')) || [
    { id: 1, name: "Marshmallow", breed: "Lionhead", age: 2, diet: 5 },
    { id: 2, name: "Clover", breed: "Netherland Dwarf", age: 1, diet: 3 },
    { id: 3, name: "Pumpkin", breed: "Holland Lop", age: 4, diet: 6 }
];
// Одразу зберігаємо в пам'ять
localStorage.setItem('rabbits', JSON.stringify(rabbits));

let displayedRabbits = [...rabbits];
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

// Перехід на сторінку створення з передачею ID для редагування
window.openEdit = function(id) {
    window.location.href = `create.html?editId=${id}`;
};

updateView();