"use strict";
const container = document.querySelector("#container");

//use nested for loop to create 16*16 divs

for (let i = 1; i <= 16; i++) {
  for (let j = 1; j <= 16; j++) {
    let div = document.createElement("div");
    div.setAttribute("id", `${i}${j}`);
    container.appendChild(div);
  }
}

//add event listener to the divs
const divs = document.querySelectorAll("#container div");
divs.forEach((div) => {
  div.addEventListener("click", () => {
    div.style.backgroundColor = "black";
  });
});
