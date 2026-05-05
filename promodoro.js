let timeDisplay = document.getElementById("time");
let modeDisplay = document.getElementById("mode");

let sessionDisplay = document.getElementById("session");
let breakDisplay = document.getElementById("break");

let sPlus = document.getElementById("sPlus");
let sMinus = document.getElementById("sMinus");
let bPlus = document.getElementById("bPlus");
let bMinus = document.getElementById("bMinus");

let startPause = document.getElementById("startPause");
let resetBtn = document.getElementById("reset");

let sessionTime = 20;
let breakTime = 5;

let timer = null;
let running = false;
let isSession = true;
let timeLeft = sessionTime * 60;

// Update UI
function updateDisplay() {
  let min = Math.floor(timeLeft / 60);
  let sec = timeLeft % 60;

  timeDisplay.textContent =
    String(min).padStart(2, '0') + ":" +
    String(sec).padStart(2, '0');

  sessionDisplay.textContent = sessionTime + " min";
  breakDisplay.textContent = breakTime + " min";
}

// Timer logic
function tick() {
  timeLeft--;

  if (timeLeft < 0) {
    isSession = !isSession;

    if (isSession) {
      timeLeft = sessionTime * 60;
      modeDisplay.textContent = "Session 1";
      timeDisplay.style.color = "#00bcd4";
    } else {
      timeLeft = breakTime * 60;
      modeDisplay.textContent = "Break!";
      timeDisplay.style.color = "orange";
    }
  }

  updateDisplay();
}

// Disable buttons while running
function toggleControls(disable) {
  sPlus.disabled = disable;
  sMinus.disabled = disable;
  bPlus.disabled = disable;
  bMinus.disabled = disable;
}

// Event Listeners
sPlus.onclick = () => {
  sessionTime++;
  if (isSession) timeLeft = sessionTime * 60;
  updateDisplay();
};

sMinus.onclick = () => {
  if (sessionTime > 0) sessionTime--;
  if (isSession) timeLeft = sessionTime * 60;
  updateDisplay();
};

bPlus.onclick = () => {
  breakTime++;
  updateDisplay();
};

bMinus.onclick = () => {
  if (breakTime > 0) breakTime--;
  updateDisplay();
};

startPause.onclick = () => {
  if (!running) {
    timer = setInterval(tick, 1000);
    running = true;
    startPause.textContent = "Pause";
    toggleControls(true);
  } else {
    clearInterval(timer);
    running = false;
    startPause.textContent = "Start";
    toggleControls(false);
  }
};

resetBtn.onclick = () => {
  clearInterval(timer);
  running = false;

  sessionTime = 20;
  breakTime = 5;
  isSession = true;
  timeLeft = sessionTime * 60;

  modeDisplay.textContent = "Session 1";
  timeDisplay.style.color = "#00bcd4";
  startPause.textContent = "Start";

  toggleControls(false);
  updateDisplay();
};

// Initial load
updateDisplay();