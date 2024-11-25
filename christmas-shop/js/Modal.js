export class Modal {
    constructor({ id, name, category, description, superpowers }) {
        this.id = `pop-up-${id}`;
        this.img = '';
        this.name = name;
        this.category = category;
        this.description = description;
        this.superpowers = superpowers;
    }

    // Modal generator
    generateModal() {
        const modal = document.createElement('div');
        modal.className = 'pop-up';
        modal.setAttribute('data-modal', '');
        modal.setAttribute('id', this.id);

        const popUpWindow = document.createElement('div');
        popUpWindow.className = 'pop-up__window';
        modal.append(popUpWindow);

        const buttonClose = document.createElement('button');
        buttonClose.className = 'modal__btn';
        buttonClose.type = 'button';
        buttonClose.innerHTML = `<svg width="40" height="40" viewBox="0 0 40 40" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path d="M30 10L10 30" stroke="#181C29" stroke-width="2" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M10 10L30 30" stroke="#181C29" stroke-width="2" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>`;
        popUpWindow.append(buttonClose);

        const bestGiftsItem = document.createElement('div');
        bestGiftsItem.className = 'best-gifts__item';
        popUpWindow.append(bestGiftsItem);

        const img = document.createElement('img');
        img.className = 'best-gifts__img';
        const categoryImages = {
            'For Work': 'assets/img/gift-for-work.png',
            'For Health': 'assets/img/gift-for-health.png',
            'For Harmony': 'assets/img/gift-for-harmony.png',
        };
        img.src = categoryImages[this.category];
        img.alt = `Gifts ${this.category}`;
        bestGiftsItem.append(img);

        const descrWrapper = document.createElement('div');
        descrWrapper.className = 'best-gifts__descr';
        bestGiftsItem.append(descrWrapper);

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

        if (this.description) {
            const description = document.createElement('p');
            description.className = 'modal__text';
            description.textContent = this.description;
            descrWrapper.append(description);
        }

        if (this.superpowers) {
            const superpowers = document.createElement('div');
            superpowers.className = 'superpowers';
            descrWrapper.append(superpowers);

            const superpowersTitle = document.createElement('h4');
            superpowersTitle.className = 'superpowers__title best-gifts__category';
            superpowersTitle.textContent = 'Adds superpowers to:';
            superpowers.append(superpowersTitle);

            const superpowersList = document.createElement('ul');
            superpowersList.className = 'superpowers__list';
            superpowers.append(superpowersList);

            const superpowersEntries = Object.entries(this.superpowers);
            superpowersEntries.map(([key, value]) => {
                const superpowersItem = document.createElement('li');
                superpowersItem.className = 'superpowers__item';
                superpowersList.append(superpowersItem);

                const superpowersText = document.createElement('span');
                superpowersText.className = 'superpowers__text';
                const firstLetter = key[0].toUpperCase();

                const remString = key.slice(1);
                superpowersText.textContent = `${firstLetter}${remString}`;
                superpowersItem.append(superpowersText);

                const superpowersTotal = document.createElement('div');
                superpowersTotal.className = 'superpowers__total';
                superpowersItem.append(superpowersTotal);

                const superpowersCount = document.createElement('span');
                superpowersCount.className = 'superpowers__count';
                superpowersCount.textContent = value;
                superpowersTotal.append(superpowersCount);

                const rating = document.createElement('div');
                rating.className = 'rating';
                superpowersTotal.append(rating);

                let snowCount = value / 100;
                let snowTranspCount = 5 - snowCount;

                for (let i = 0; i < snowCount; i++) {
                    const ratingImg = document.createElement('img');
                    ratingImg.src = `assets/icons/snow-rating_red.svg`;
                    ratingImg.className = 'rating__img';
                    rating.append(ratingImg);
                }

                if (snowTranspCount > 0) {
                    for (let i = 0; i < snowTranspCount; i++) {
                        const ratingImg = document.createElement('img');
                        ratingImg.src = `assets/icons/snow-rating_transp.svg`;
                        ratingImg.className = 'rating__img';
                        rating.append(ratingImg);
                    }
                }
            })
        }
        return modal;
    }
}