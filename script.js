function updateClock() {
  let now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Add leading zeros (e.g., 09:05:07)
  hours = (hours < 10 ? "0" : "") + hours;
  minutes = (minutes < 10 ? "0" : "") + minutes;
  seconds = (seconds < 10 ? "0" : "") + seconds;

  let timeString = hours + ":" + minutes + ":" + seconds;

  document.getElementById("time").textContent = timeString;
}

// Update every second
setInterval(updateClock, 1000);
updateClock(); // run once immediately
