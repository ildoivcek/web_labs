let rabbits = JSON.parse(localStorage.getItem('rabbits')) || [];

const bunnyForm = document.getElementById('bunnyForm');
const modal = document.getElementById('modal');
const modalText = document.getElementById('modalText');
const pageTitle = document.getElementById('pageTitle');

// Перевіряємо, чи ми прийшли сюди редагувати (чи є ID в URL)
const urlParams = new URLSearchParams(window.location.search);
const editId = urlParams.get('editId');

if (editId) {
    pageTitle.textContent = 'Edit bunny';
    const rabbit = rabbits.find(r => r.id == editId);
    if (rabbit) {
        document.getElementById('editId').value = rabbit.id;
        document.getElementById('bunnyName').value = rabbit.name;
        document.getElementById('bunnyBreed').value = rabbit.breed;
        document.getElementById('bunnyAge').value = rabbit.age;
        document.getElementById('bunnyDiet').value = rabbit.diet;
    }
}

function showModal(text) {
    modalText.textContent = text;
    modal.classList.remove('hidden');
}

document.getElementById('closeModal').addEventListener('click', () => {
    modal.classList.add('hidden');
    if (modalText.textContent.includes('successfully') || modalText.textContent.includes('added')) {
        window.location.href = 'index.html'; // Повертаємось на головну після успіху
    }
});

bunnyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (!bunnyForm.checkValidity()) {
        showModal('Please fill all fields correctly!');
        return;
    }

    const currentEditId = document.getElementById('editId').value;

    if (currentEditId) {
        // Логіка редагування (хоч і не вимагалась, але раз ми тут)
        showModal('Data is correct! (Update not required by lab)');
    } else {
        // Логіка створення
        rabbits.push({
            id: Date.now(), // унікальний ID
            name: document.getElementById('bunnyName').value,
            breed: document.getElementById('bunnyBreed').value,
            age: Number(document.getElementById('bunnyAge').value),
            diet: Number(document.getElementById('bunnyDiet').value)
        });
        localStorage.setItem('rabbits', JSON.stringify(rabbits));
        bunnyForm.reset();
        showModal('Bunny added successfully!');
    }
});