 let startTime = 0;
let updatedTime = 0;
let difference = 0;
let timerInterval;
let isRunning = false;
let lapCount = 1;

const display = document.getElementById("display");
const startStopBtn = document.getElementById("startStopBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

function updateTime() {
  updatedTime = new Date().getTime();
  difference = updatedTime - startTime;

  let hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000*60*60));
  let minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000*60));
  let seconds = Math.floor((difference % (1000 * 60)) / 1000);
  let milliseconds = Math.floor((difference % 1000) / 10);

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  milliseconds = milliseconds < 10 ? "0" + milliseconds : milliseconds;

  display.innerHTML = `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

function startStop() {
  if (!isRunning) {
    startTime = new Date().getTime() - difference;
    timerInterval = setInterval(updateTime, 10);
    startStopBtn.innerHTML = "Pause";
    isRunning = true;
  } else {
    clearInterval(timerInterval);
    startStopBtn.innerHTML = "Resume";
    isRunning = false;
  }
}

function reset() {
  clearInterval(timerInterval);
  difference = 0;
  isRunning = false;
  display.innerHTML = "00:00:00.00";
  startStopBtn.innerHTML = "Start";
  laps.innerHTML = "";
  lapCount = 1;
}

function lap() {
  if (isRunning) {
    const li = document.createElement("li");
    li.innerText = `Lap ${lapCount++}: ${display.innerHTML}`;
    laps.appendChild(li);
    laps.scrollTop = laps.scrollHeight;
  }
}

startStopBtn.addEventListener("click", startStop);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", lap);
