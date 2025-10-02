// Stopwatch logic with milliseconds and button state management

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

// Format time as HH:MM:SS:MS
function formatTime(milliseconds) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const ms = Math.floor((milliseconds % 1000) / 10); // 2 digits

  return (
    `${hours.toString().padStart(2, '0')}:` +
    `${minutes.toString().padStart(2, '0')}:` +
    `${seconds.toString().padStart(2, '0')}.` +
    `${ms.toString().padStart(2, '0')}`
  );
}

// Update the timer display
function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

// Manage button states for better UX
function updateButtonStates() {
  startBtn.disabled = isRunning;
  stopBtn.disabled = !isRunning;
  resetBtn.disabled = isRunning || elapsedTime === 0;
}

// Start the stopwatch
function start() {
  if (!isRunning) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      updateDisplay();
      updateButtonStates();
    }, 10);
    isRunning = true;
    updateButtonStates();
  }
}

// Stop/pause the stopwatch
function stop() {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
    updateButtonStates();
  }
}

// Reset the stopwatch
function reset() {
  clearInterval(timerInterval);
  isRunning = false;
  elapsedTime = 0;
  updateDisplay();
  updateButtonStates();
}

// Accessibility: Add aria-labels
startBtn.setAttribute('aria-label', 'Start the stopwatch');
stopBtn.setAttribute('aria-label', 'Stop the stopwatch');
resetBtn.setAttribute('aria-label', 'Reset the stopwatch');

// Event listeners
startBtn.addEventListener('click', start);
stopBtn.addEventListener('click', stop);
resetBtn.addEventListener('click', reset);

// Initialize display and button states
updateDisplay();
updateButtonStates();