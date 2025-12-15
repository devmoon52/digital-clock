console.log("digital clock")


// Digital Clock
let clock = document.getElementById("clock")
const amPM = document.querySelector(".amPM")

function updateClock() {
    let now = new Date()
    let h = now.getHours()
    let m = now.getMinutes()
    let s = now.getSeconds()

    let session = "AM"

    if (h == 0) {
        h = 12
    } else if (h > 12) {
        h = h - 12
        session = "PM"
    }

    clock.innerText = `${pad(h)}:${pad(m)}:${pad(s)}`
    amPM.innerText = session
}

setInterval(updateClock, 1000)

function pad(nums) {
    return nums.toString().padStart(2, "0")
}