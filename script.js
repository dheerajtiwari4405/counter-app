let display = document.querySelector(".sho");
let inbtn = document.querySelector("#inbtn");
let debtn = document.querySelector("#debtn");
let rstbtn = document.querySelector("#resetbtn");

let count = localStorage.getItem("count")
? Number(localStorage.getItem("count")): 0;

display.textContent = count;

inbtn.addEventListener("click", function () {
  count++;
  display.textContent = count;
  localStorage.setItem("count", count);
});

debtn.addEventListener("click", function () {
  if (count > 0){
    count--;
    display.textContent = count;
    localStorage.setItem("count", count);
  }
});

rstbtn.addEventListener("click", function () {
  count = 0;
  display.textContent = count;
  localStorage.setItem("count", count);
});
localStorage