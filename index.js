let hour = document.querySelector('.hr');
let minute = document.querySelector('.min');
let second = document.querySelector('.sec');

setInterval(() => {
    // Selection
    let date = new Date();
    let hr = date.getHours();
    let min = date.getMinutes();
    let sec = date.getSeconds();

    // Calculation
    let hourClac = hr*30 + min/2;
    let minuteCalc = min*6;
    let secondCalc = sec*6;

    // Rotation
     hour.style.transform = `rotate(${hourClac}deg)`;
     minute.style.transform = `rotate(${minuteCalc}deg)`;
     second.style.transform = `rotate(${secondCalc}deg)`;    
}, 1000);

function updateDigitalClock() {
  const now = new Date();
  const dateElem = document.querySelector('#digitalclock .date');
  const timeElem = document.querySelector('#digitalclock .time');
  const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
  dateElem.textContent = now.toLocaleDateString(undefined, options);
  timeElem.textContent = now.toLocaleTimeString();
}

setInterval(updateDigitalClock, 1000);
updateDigitalClock();



// stopwatch functionality
let isStopwatch = false;
let stopwatchStart = null;
let stopwatchInterval = null;

const toggleLabel = document.getElementById('toggleModeBtn');
const toggleCheckbox = toggleLabel.querySelector('.chk');
const timeElem = document.querySelector('#digitalclock .time');
const dateElem = document.querySelector('#digitalclock .date');
const sliderTxt = toggleLabel.querySelector('.slidertxt');

toggleCheckbox.addEventListener('change', () => {
  isStopwatch = toggleCheckbox.checked;
  if (isStopwatch) {
    dateElem.style.display = "none";
    startStopwatch();
    sliderTxt.textContent = "Switch to Digital Clock";
  } else {
    dateElem.style.display = "";
    stopStopwatch();
    updateDigitalClock();
    sliderTxt.textContent = "Switch to Stopwatch";
  }
});

function startStopwatch() {
  stopwatchStart = Date.now();
  stopwatchInterval = setInterval(() => {
    const elapsed = Date.now() - stopwatchStart;
    const ms = Math.floor((elapsed % 1000) / 10);
    const sec = Math.floor((elapsed / 1000) % 60);
    const min = Math.floor((elapsed / (1000 * 60)) % 60);
    const hr = Math.floor((elapsed / (1000 * 60 * 60)) % 24);
    timeElem.textContent =
      `${hr.toString().padStart(2, '0')}:` +
      `${min.toString().padStart(2, '0')}:` +
      `${sec.toString().padStart(2, '0')}.` +
      `${ms.toString().padStart(2, '0')}`;
  }, 10);
}

function stopStopwatch() {
  clearInterval(stopwatchInterval);
}

window.addEventListener('DOMContentLoaded', () => {
  toggleCheckbox.checked = false;
});