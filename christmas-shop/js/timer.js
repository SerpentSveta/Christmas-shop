const days = document.querySelector('.days');
const hours = document.querySelector('.hours');
const minutes = document.querySelector('.minutes');
const seconds = document.querySelector('.seconds');

// const currentDateUTC = currentDate.toUTCString();
// const newYearDateUTC = newYearDate.toUTCString();

const updateDate = () => {
    const currentDate = new Date();
    const nextYear = currentDate.getUTCFullYear() + 1;
    const newYearDate = new Date(Date.UTC(nextYear, 0, 1, 0, 0, 0));
    const restOfDays = newYearDate.getTime() - currentDate.getTime();

    const daysCount = Math.floor(restOfDays / (1000 * 60 * 60 * 24));
    const hoursCount = Math.floor((restOfDays / (1000 * 60 * 60)) % 24);
    const minutesCount = Math.floor((restOfDays / (1000 * 60)) % 60);
    const secondsCount = Math.floor((restOfDays / 1000) % 60);

    days.textContent = daysCount;
    hours.textContent = hoursCount;
    minutes.textContent = minutesCount;
    seconds.textContent = secondsCount;
}

setInterval(updateDate, 1000);


