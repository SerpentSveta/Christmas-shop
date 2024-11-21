import { Card } from "./Card.js";
import { data } from "./data.js";

const tabsList = document.querySelector('.best-gifts__list');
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

const renderCards = (fourCards) => {
    tabsList.textContent = '';
    fourCards.forEach((card) => {
        tabsList.append(card.generateCard());
    });
};

window.addEventListener('load', function () {
    generateCards(data);
    const shuffledCards = shuffle(cards);
    const fourCards = shuffledCards.slice(0, 4);
    renderCards(fourCards);
});