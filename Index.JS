const counter = document.getElementById("counter");
const btnPlus = document.getElementById("speedPlus");
const btnMinus = document.getElementById("speedMinus");
const btnReset = document.getElementById("reset");

let seconds = 0;
let minutes = 0;
let timer = null;
let speed = 1000; // скорость (мс)

function updateCounter() {
  seconds++;
  if (seconds >= 60) {
    seconds = 0;
    minutes++;
  }
  counter.textContent =
    String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

// Speed +
btnPlus.addEventListener("click", () => {
  document.body.style.backgroundColor = "#ccffcc"; // светло-зелёный фон
  counter.style.color = "#ff6666"; // светло-красные цифры

  clearInterval(timer);
  speed = Math.max(200, speed - 200); // ускоряем
  timer = setInterval(updateCounter, speed);
});

// Speed -
btnMinus.addEventListener("click", () => {
  document.body.style.backgroundColor = "#ffcccc"; // светло-красный фон
  counter.style.color = "#66ff66"; // светло-зелёные цифры

  clearInterval(timer);
  speed += 200; // замедляем
  timer = setInterval(updateCounter, speed);
});

// Reset
btnReset.addEventListener("click", () => {
  clearInterval(timer);
  seconds = 0;
  minutes = 0;
  counter.textContent = "00:00";
  document.body.style.backgroundColor = "gray"; // серый фон
  counter.style.color = "black"; // чёрные цифры
  speed = 1000;
});
