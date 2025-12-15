

// Stop Watch


let mainTime = document.querySelector(".mainTime");
let miniTime = document.querySelector(".miniTime");

let s = 0, m = 0, h = 0, miniS = 0;
let timer = null;
let isRunning = false;

let startPauseBtn = document.querySelector(".startPause");
let resetBtn = document.querySelector(".raset");

startPauseBtn.addEventListener("click", () => {
    if (!isRunning) {
        timer = setInterval(() => {
            miniS++;
            if (miniS === 100) {
                miniS = 0;
                s++;
                if (s === 60) {
                    s = 0;
                    m++;
                    if (m === 60) {
                        m = 0;
                        h++;
                    }
                }
            }

            mainTime.innerText = `${pad(h)}:${pad(m)}:${pad(s)}`;
            miniTime.innerText = pad(miniS);
        }, 10);

        startPauseBtn.innerText = "PAUSE";
        isRunning = true;
    } else {
        clearInterval(timer);
        startPauseBtn.innerText = "START";
        isRunning = false;
    }
});

resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    h = m = s = miniS = 0;
    mainTime.innerText = "00:00:00";
    miniTime.innerText = "000";
    startPauseBtn.innerText = "START";
    isRunning = false;
});

function pad(val) {
    return val.toString().padStart(2, "0");
}
