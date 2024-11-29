const btnScroll = document.querySelector('.btn__scroll');

const mql = window.matchMedia("(max-width: 768px)");

const screenChange = () => {
    if (mql.matches && window.pageYOffset > 300) {
        btnScroll.classList.remove('hidden');
    } else {
        btnScroll.classList.add('hidden');
    }
}

window.addEventListener("scroll", screenChange);
mql.addEventListener("change", screenChange);

btnScroll.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
    });
})

screenChange();
