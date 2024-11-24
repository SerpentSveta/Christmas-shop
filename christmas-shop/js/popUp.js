import { Modal } from "./Modal.js";
import { data } from "./data.js";

const giftsList = document.querySelector('.best-gifts__list');
const modals = [];

const generateModals = (data) => {
    data.forEach(modal => {
        modals.push(new Modal(modal));
    });
};

generateModals(data);

giftsList.addEventListener('click', function (event) {
    const card = event.target.closest('[data-modal-card]');
    if (card) {
        const modalId = card.getAttribute('data-modal-card');
        renderModal(modalId);
    }
});

const renderModal = (modalId) => {
    modals.forEach((modal) => {
        if (modal.id === modalId) {
            const modalElement = modal.generateModal();
            document.querySelector('body').append(modalElement);
            modalElement.classList.add('visible');

            const closeButton = modalElement.querySelector('.modal__btn');
            closeButton.addEventListener('click', function () {
                modalElement.classList.add('hidden');
            });
        }
    });
};