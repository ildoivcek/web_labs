const API_URL = 'http://127.0.0.1:5000/rabbits';

const bunnyForm = document.getElementById('bunnyForm');
const modal = document.getElementById('modal');
const modalText = document.getElementById('modalText');
const pageTitle = document.getElementById('pageTitle');
const editIdInput = document.getElementById('editId');

// дивимось чи ми прийшли сюди редагувати чи є айді в юрл
const urlParams = new URLSearchParams(window.location.search);
const editId = urlParams.get('editId');

//  якщо це редагування тягнемо дані з бекенду щоб заповнити форму
if (editId) {
    pageTitle.textContent = 'Edit bunny';
    fetchRabbitsForEdit();
}

async function fetchRabbitsForEdit() {
    try {
        const response = await fetch(API_URL);
        const allRabbits = await response.json();
        const rabbit = allRabbits.find(r => r.id == editId);
        
        if (rabbit) {
            editIdInput.value = rabbit.id;
            document.getElementById('bunnyName').value = rabbit.name;
            document.getElementById('bunnyBreed').value = rabbit.breed;
            document.getElementById('bunnyAge').value = rabbit.age;
            document.getElementById('bunnyDiet').value = rabbit.diet;
        }
    } catch (error) {
        showModal('Error fetching bunny data!');
    }
}

function showModal(text) {
    modalText.textContent = text;
    modal.classList.remove('hidden');
}

document.getElementById('closeModal').addEventListener('click', () => {
    modal.classList.add('hidden');
    // після успішного збереження повертаємось на головну сторінку
    if (modalText.textContent.includes('successfully') || modalText.textContent.includes('added')) {
        window.location.href = 'index.html';
    }
});

bunnyForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (!bunnyForm.checkValidity()) {
        showModal('Please fill all fields correctly!');
        return;
    }

    const currentEditId = editIdInput.value;
    
    const rabbitData = {
        name: document.getElementById('bunnyName').value,
        breed: document.getElementById('bunnyBreed').value,
        age: Number(document.getElementById('bunnyAge').value),
        diet: Number(document.getElementById('bunnyDiet').value)
    };

    if (currentEditId) {
        //  апдейт (пут запит)
        try {
            await fetch(`${API_URL}/${currentEditId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(rabbitData)
            });
            showModal('Data updated on server successfully!');
        } catch (error) {
            showModal('Error updating bunny!');
        }
        // if(currentEditId) {
           fetch(`${API_URL}/${currentEditId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(rabbitData)
            });
            .then(() => {
                showModal('Data is updated sucessfully');
            }

            .catch((error) => {
                showModal('Error updating');
            })
        }
        
    } else {
        //  створення (пост запит)
        try {
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(rabbitData)
            });
            bunnyForm.reset();
            showModal('Bunny added to server successfully!');
        } catch (error) {
            showModal('Error saving bunny!');
        }
    }
});