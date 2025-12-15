console.log("timer.js");

// Set Timer
let hour = document.getElementById("inputHour");
let mintute = document.getElementById("inputMins");
let second = document.getElementById("inputSecs");
let timesUp = document.querySelector(".timesUp")
timesUp.style.display = "none"

let h = null;
let m = null;
let s = null;

let set = document.getElementById("set");
let step = "set";

set.addEventListener("click", getTimes);

let countDown = document.querySelector(".countDown");
countDown.innerText = `00:00:00`;

function getTimes() {
  if (step === "set") {
    timesUp.style.display = "none"

    h = Number(hour.value);
    m = Number(mintute.value);
    s = Number(second.value);

    countDown.innerText = `${pad(h)}:${pad(m)}:${pad(s)}`;

    set.innerText = "START";
    step = "start";

  } else if (step === "start") {
    countingDown();
    timesUp.style.display = "none"
    step = null;
  }
}

function countingDown() {
  let timer = setInterval(() => {
    if (h === 0 && m === 0 && s === 0) {
      clearInterval(timer);
      countDown.innerText = `00:00:00`;
      step = "set";
      set.innerText = "SET";
      timesUp.style.display = "block"
      return;
    }

    else if (s === 0) {
      if (m > 0) {
        m--;
        s = 59;
      } else if (h > 0) {
        h--;
        m = 59;
        s = 59;
      }
    } else {
      s--;
    }

    countDown.innerText = `${pad(h)}:${pad(m)}:${pad(s)}`;
  }, 1000);
}

function pad(num) {
  return num.toString().padStart(2, "0");
}