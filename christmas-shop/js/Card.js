export class Card {
    constructor({ id, name, category }) {
        this.id = id;
        this.img = '';
        this.name = name;
        this.category = category;
    }

    // Cards generator
    generateCard() {
        const card = document.createElement('li');
        card.className = 'best-gifts__item';
        card.setAttribute('data-modal-card', `pop-up-${this.id}`);


        const img = document.createElement('img');
        img.className = 'best-gifts__img';
        if (this.category === 'For Work') {
            img.src = `assets/img/gift-for-work.png`
        } else if (this.category === 'For Health') {
            img.src = `assets/img/gift-for-health.png`
        } else {
            img.src = `assets/img/gift-for-harmony.png`
        }
        img.alt = `Gifts ${this.category}`;
        card.append(img);


        const descrWrapper = document.createElement('div');
        descrWrapper.className = 'best-gifts__descr';
        card.append(descrWrapper);

        if (this.category) {
            const categoryTitle = document.createElement('h4');
            if (this.category === 'For Work') {
                categoryTitle.className = 'best-gifts__category best-gifts__category--work';
            } else if (this.category === 'For Health') {
                categoryTitle.className = 'best-gifts__category best-gifts__category--health';
            } else {
                categoryTitle.className = 'best-gifts__category best-gifts__category--harmony';
            }
            categoryTitle.textContent = this.category;
            descrWrapper.append(categoryTitle);
        }

        if (this.name) {
            const nameTitle = document.createElement('h3');
            nameTitle.className = 'best-gifts__text h3';
            nameTitle.textContent = this.name;
            descrWrapper.append(nameTitle);
        }
        return card;
    }
}