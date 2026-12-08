// цей файл відповідає тільки за одну річ: відкриває і закриває мобільне меню

// знаходимо кнопку-гамбургер і блок з меню за їхніми id з html
const burgerBtn = document.getElementById('burgerBtn');
const headerMenu = document.getElementById('headerMenu');

// коли клікаємо по гамбургеру — перемикаємо два класи:
// один робить з паличок хрестик (стилі в animations.css),
// другий показує/ховає саме меню (стилі в media.css)
burgerBtn.addEventListener('click', function () {
    burgerBtn.classList.toggle('burger--active');
    headerMenu.classList.toggle('header__menu--open');
});
