const startButton = document.getElementById("start-stop-button");
const timerDisplay = document.getElementById("timer-display");
const modeButtons = document.querySelectorAll(".mode-button");
const somDoAlarme = new Audio("assets/song/alarme-pomodoro.mp3");

let minutes = 25;
let seconds = 0;
let isRunning = false;
let timerInterval;

startButton.addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;
    startButton.textContent = "PAUSAR";

    timerInterval = setInterval(() => {
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(timerInterval);
          somDoAlarme.play();
        } else {
          minutes--;
          seconds = 59;
        }
      } else {
        seconds--;
      }

      const formattedSeconds = seconds < 10 ? "0" + seconds : seconds;
      const formattedMinutes = minutes < 10 ? "0" + minutes : minutes;
      timerDisplay.textContent = `${formattedMinutes}:${formattedSeconds}`;
    }, 1000);
  } else {
    isRunning = false;
    startButton.textContent = "RETOMAR";
    clearInterval(timerInterval);
  }
});

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modeButtons.forEach((btn) => {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    const mode = button.dataset.mode;

    clearInterval(timerInterval);
    isRunning = false;
    startButton.textContent = "INICIAR";

    if (mode === "pomodoro") {
      minutes = 25;
    } else if (mode === "shortBreak") {
      minutes = 5;
    } else if (mode === "longBreak") {
      minutes = 15;
    }

    seconds = 0;
    const formattedSeconds = seconds < 10 ? "0" + seconds : seconds;
    const formattedMinutes = minutes < 10 ? "0" + minutes : minutes;
    timerDisplay.textContent = `${formattedMinutes}:${formattedSeconds}`;
  });
});
