"use strict";
const container = document.querySelector("#container");
let defaultGrid = 16;

//create the new grid button
const newPad = document.createElement("button");
newPad.textContent = "Create new Sketch Pad";
document.querySelector("body").insertBefore(newPad, container);

//add event handler thet adjust grid
newPad.addEventListener("click", () => {
  defaultGrid = parseInt(prompt("Enter new grid size. Max 100", 16));
  container.innerHTML = "";
  for (let i = 1; i <= defaultGrid; i++) {
    for (let j = 1; j <= defaultGrid; j++) {
      let div = document.createElement("div");
      let newPadding = 30 * (16 / defaultGrid) - 10; //formula to adjust padding of the created divs
      div.setAttribute("id", `${i}${j}`);
      div.style.padding = `${newPadding}px`;
      container.appendChild(div);
    }
  }
});

//use nested for loop to create 16*16 divs

for (let i = 1; i <= defaultGrid; i++) {
  for (let j = 1; j <= defaultGrid; j++) {
    let div = document.createElement("div");
    div.setAttribute("id", `${i}${j}`);
    div.style.padding = "20px";
    div.style.margin = "10px";
    container.appendChild(div);
  }
}

//add event listener to the divs
let divs = document.querySelectorAll("#container div");
divs.forEach((div) => {
  div.addEventListener("mouseover", () => {
    div.style.backgroundColor = "black";
  });
});
