const timeDisplay = document.getElementById('timeDisplay');
const millisecondsDisplay = document.getElementById('milliseconds');
const startStopButton = document.getElementById('startStopBtn');
const clearButton = document.getElementById('clearBtn');

let startTime = 0;
let elapsedTime = 0;
let animationFrameId = null;
let isRunning = false;

function pad(value, length = 2) {
  return String(value).padStart(length, '0');
}

function formatTime(milliseconds) {
  const totalMilliseconds = Math.floor(milliseconds);
  const hours = Math.floor(totalMilliseconds / 3_600_000);
  const minutes = Math.floor((totalMilliseconds % 3_600_000) / 60_000);
  const seconds = Math.floor((totalMilliseconds % 60_000) / 1_000);
  const millis = totalMilliseconds % 1_000;

  return {
    main: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
    milliseconds: pad(millis, 3)
  };
}

function render(milliseconds) {
  const formattedTime = formatTime(milliseconds);
  timeDisplay.textContent = formattedTime.main;
  millisecondsDisplay.textContent = formattedTime.milliseconds;
}

function updateStopwatch(currentTime) {
  elapsedTime = currentTime - startTime;
  render(elapsedTime);
  animationFrameId = requestAnimationFrame(updateStopwatch);
}

function startStopwatch() {
  startTime = performance.now() - elapsedTime;
  animationFrameId = requestAnimationFrame(updateStopwatch);
  isRunning = true;
  startStopButton.textContent = 'Pause';
}

function pauseStopwatch() {
  cancelAnimationFrame(animationFrameId);
  animationFrameId = null;
  isRunning = false;
  startStopButton.textContent = 'Start';
}

function clearStopwatch() {
  if (isRunning) {
    pauseStopwatch();
  }

  elapsedTime = 0;
  render(elapsedTime);
}

startStopButton.addEventListener('click', () => {
  if (isRunning) {
    pauseStopwatch();
  } else {
    startStopwatch();
  }
});

clearButton.addEventListener('click', clearStopwatch);

render(elapsedTime);
