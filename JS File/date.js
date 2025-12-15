

// Date with js

let now = new Date();

let dateObj = {
  1: "January",
  2: "February",
  3: "March",
  4: "April",
  5: "May",
  6: "June",
  7: "July",
  8: "August",
  9: "September",
  10: "October",
  11: "November",
  12: "December",
};

let dd = now.getDate().toString();
let mm = now.getMonth() + 1;

function month() {
  return dateObj[mm];
}

let yy = now.getFullYear().toString();

let dateNow = document.querySelector(".dateNow");
dateNow.innerHTML = `<span>${dd}-</span>
                     <span>${month()}-</span>
                     <span>${yy}</span>`;
