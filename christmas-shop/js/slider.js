const sliderContainer = document.querySelector('.slider__container');
const sliderList = document.querySelector('.slider__list');
const arrowBtnPrev = document.querySelector('.arrow__btn--prev');
const arrowBtnNext = document.querySelector('.arrow__btn--next');

const mql = window.matchMedia("(max-width: 768px)");

let offset = 0;
let click = 3;
let currentOffset = 0;
let clickCount = 0;

const calcOffset = () => {
    offset = (sliderList.offsetWidth - sliderContainer.offsetWidth) / click;
}

const screenChange = () => {
    if (mql.matches) {
        click = 6;
    } else {
        click = 3;
    }
    calcOffset();
    resetSlider();
}

const resetSlider = () => {
    currentOffset = 0;
    clickCount = 0;
    sliderList.style.transform = `translateX(0px)`;
    arrowBtnPrev.classList.add('arrow__btn--inactive');
    arrowBtnNext.classList.remove('arrow__btn--inactive');
};

screenChange();
calcOffset();

mql.addEventListener("change", screenChange);

arrowBtnNext.addEventListener('click', function () {
    if (clickCount < click) {
        currentOffset += offset;
        sliderList.style.transform = `translateX(-${currentOffset}px)`;
        clickCount++;
    }
    if (clickCount === click) {
        arrowBtnNext.classList.add('arrow__btn--inactive');
    }
    arrowBtnPrev.classList.remove('arrow__btn--inactive');
});

arrowBtnPrev.addEventListener('click', function () {
    if (clickCount > 0) {
        currentOffset -= offset;
        sliderList.style.transform = `translateX(-${currentOffset}px)`;
        clickCount--;
    }
    // На первом клике назад переключаю стили кнопок
    if (clickCount === 0) {
        arrowBtnPrev.classList.add('arrow__btn--inactive');
    }
    arrowBtnNext.classList.remove('arrow__btn--inactive');
});
