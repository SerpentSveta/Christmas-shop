const sliderContainer = document.querySelector('.slider__container');
const sliderList = document.querySelector('.slider__list');
const arrowBtnPrev = document.querySelector('.arrow__btn--prev');
const arrowBtnNext = document.querySelector('.arrow__btn--next');

let offset = 0;
let click = 3;
let currentOffset = 0;
let clickCount = 0;
const listWidth = 1993;

const calcOffset = () => {
    const containerObj = sliderContainer.getBoundingClientRect();
    const containerWidth = containerObj.width;
    offset = Math.round((listWidth - containerWidth) / click);
};

const resetSlider = () => {
    currentOffset = 0;
    clickCount = 0;
    sliderList.style.transform = `translateX(0px)`;
    arrowBtnPrev.classList.add('arrow__btn--inactive');
    arrowBtnNext.classList.remove('arrow__btn--inactive');
};

const updateSlider = () => {
    if (sliderContainer.offsetWidth <= 768) {
        click = 6;
    } else {
        click = 3;
    }
    calcOffset();
    resetSlider();
};

updateSlider();

const resizeObserver = new ResizeObserver(() => {
    updateSlider();
});

resizeObserver.observe(sliderContainer);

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
        currentOffset = Math.max(0, currentOffset);
        sliderList.style.transform = `translateX(-${currentOffset}px)`;
        clickCount--;
    }
    if (clickCount === 0) {
        arrowBtnPrev.classList.add('arrow__btn--inactive');
    }
    arrowBtnNext.classList.remove('arrow__btn--inactive');
});
