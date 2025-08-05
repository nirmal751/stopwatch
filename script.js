let startTime = Date.now();
let elapsedTime = 0;
let timerInterval;
let isRunning = true;

function updateDisplay() {
  const time = elapsedTime + (isRunning ? Date.now() - startTime : 0);

  const hours = Math.floor(time / 3600000);
  const minutes = Math.floor((time % 3600000) / 60000);
  const seconds = Math.floor((time % 60000) / 1000);

  const formatted =
    String(hours).padStart(2, '0') + ':' +
    String(minutes).padStart(2, '0') + ':' +
    String(seconds).padStart(2, '0');

  document.getElementById('stopwatch').textContent = formatted;
}

function startStopwatch() {
  if (!isRunning) {
    startTime = Date.now();
    isRunning = true;
    timerInterval = setInterval(updateDisplay, 1000);
  }
}

function pauseStopwatch() {
  if (isRunning) {
    clearInterval(timerInterval);
    elapsedTime += Date.now() - startTime;
    isRunning = false;
  }
}

function resetStopwatch() {
  clearInterval(timerInterval);
  startTime = Date.now();
  elapsedTime = 0;
  isRunning = false;
  document.getElementById('stopwatch').textContent = "00:00:00";
  document.getElementById('laps').innerHTML = "";
}

function lapTime() {
  if (isRunning) {
    const time = elapsedTime + (Date.now() - startTime);

    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);

    const formatted =
      String(hours).padStart(2, '0') + ':' +
      String(minutes).padStart(2, '0') + ':' +
      String(seconds).padStart(2, '0');

    const li = document.createElement('li');
    li.textContent = "Lap: " + formatted;
    document.getElementById('laps').appendChild(li);
  }
}

// Auto start on load
timerInterval = setInterval(updateDisplay, 1000);