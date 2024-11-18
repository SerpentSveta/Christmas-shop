const headerBtn = document.querySelector('.header__btn');
const navMenu = document.querySelector('.nav-menu');
const navMenuList = document.querySelector('.nav-menu__list');

headerBtn.addEventListener('click', function () {
    navMenu.classList.toggle('open');
})

navMenuList.addEventListener('click', function (event) {
    if (event.target.closest('.nav-menu__link')) {
        navMenu.classList.remove('open');
    }
})