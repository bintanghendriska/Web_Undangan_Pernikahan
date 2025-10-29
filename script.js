// Set the target date and time
const targetDate = new Date("2025-01-20T00:00:00").getTime();

// Update the countdown every second
const countdownInterval = setInterval(function () {
  const now = new Date().getTime();
  const timeLeft = targetDate - now;

  // Calculate days, hours, minutes, and seconds
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  // Display the result
  const countdownElement = document.getElementById("countdown");
  if (timeLeft > 0) {
    countdownElement.innerHTML = `
      <div class="countdown-item">
        <div class="number">${days}</div>
        <div class="label">Hari</div>
      </div>
      <div class="countdown-item">
        <div class="number">${hours}</div>
        <div class="label">Jam</div>
      </div>
      <div class="countdown-item">
        <div class="number">${minutes}</div>
        <div class="label">Menit</div>
      </div>
      <div class="countdown-item">
        <div class="number">${seconds}</div>
        <div class="label">Detik</div>
      </div>`;
  } else {
    clearInterval(countdownInterval);
    countdownElement.innerHTML = `<div>Acara telah dimulai!</div>`;
  }
}, 1000);

// auto scroll
