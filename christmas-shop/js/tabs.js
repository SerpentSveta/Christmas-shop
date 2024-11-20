const tabsList = document.querySelector('.tabs__list');
const tabsLink = document.querySelectorAll('.tabs__link');

tabsList.addEventListener('click', function (event) {
    if (event.target.classList.contains('tabs__link')) {
        let selectedTab = event.target;
        tabsLink.forEach(tab => {
            tab.classList.remove('tabs__link--selected');
        })
        selectedTab.classList.add('tabs__link--selected');
    }
})