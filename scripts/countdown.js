const eventDate = new Date("2026-12-25T00:00:00");

function updateCountdown() {
    const now = new Date();
    const difference = eventDate - now;
    const timer = document.getElementById("timer");

    if (difference <= 0) {
        timer.textContent = "CHRISTMAS CHAOS! Reserve now and save 50%!";
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    timer.textContent = `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
}

updateCountdown();
setInterval(updateCountdown, 1000);
