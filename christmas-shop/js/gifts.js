import { Card } from "./Card.js";
import { data } from "./data.js";

const tabsList = document.querySelector('.tabs__list');
const tabsLink = document.querySelectorAll('.tabs__link');
const giftsList = document.querySelector('.best-gifts__list');
const cards = [];


const generateCards = (data) => {
    data.forEach(card => {
        cards.push(new Card(card));
    });
};

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const renderCards = (cards) => {
    giftsList.textContent = '';
    cards.forEach((card) => {
        giftsList.append(card.generateCard());
    });
};

window.addEventListener('load', function () {
    generateCards(data);
    const shuffledCards = shuffle(cards);
    renderCards(shuffledCards);
});

tabsList.addEventListener('click', function (event) {
    const selectedTab = event.target.closest('.tabs__link');
    if (selectedTab) {
        tabsLink.forEach(tab => {
            tab.classList.remove('tabs__link--selected');
        })
        selectedTab.classList.add('tabs__link--selected');
    }
    if (selectedTab.innerText.toLowerCase() === 'all') {
        const shuffledCards = shuffle(cards);
        renderCards(shuffledCards);
    } else {
        const filteredCards = filterTabs(selectedTab);
        renderCards(filteredCards);
    }
})

const filterTabs = (selectedTab) => {
    if (selectedTab.innerText.toLowerCase() === 'for work') {
        return cards.filter((item) => item.category === 'For Work');
    } else if (selectedTab.innerText.toLowerCase() === 'for health') {
        return cards.filter((item) => item.category === 'For Health');
    } else {
        return cards.filter((item) => item.category === 'For Harmony');
    }
};