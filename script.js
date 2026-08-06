"use strict";
const container = document.querySelector("#container");
let defaultGrid = 16;
let divSize = (container.clientWidth - 8 * (defaultGrid - 1)) / defaultGrid; //8 is the gap.

//create the new grid button
const newPad = document.createElement("button");
newPad.textContent = "Create new Sketch Pad";
document.querySelector("body").insertBefore(newPad, container);

//this function draws the divs
function drawDivs(size) {
  for (let i = 1; i <= size; i++) {
    for (let j = 1; j <= size; j++) {
      let div = document.createElement("div");
      div.setAttribute("id", `${i}${j}`);
      div.style.width = `${divSize}px`;
      div.style.height = `${divSize}px`;
      container.appendChild(div);
    }
  }
}
function rGB() {
  let RGB = [];
  for (let k = 0; k < 3; k++) {
    RGB.push(Math.floor(Math.random() * 256));
  }
  return RGB;
}

//add event handler thet adjust grid
newPad.addEventListener("click", () => {
  defaultGrid = parseInt(prompt("Enter new grid size. Max 100", 16));
  if (defaultGrid > 100) {
    alert("Maximum of 100 x 100 Grid");
  } else {
    container.replaceChildren();
    divSize = (container.clientWidth - 8 * (defaultGrid - 1)) / defaultGrid; //recalculate div size

    for (let row = 1; row <= defaultGrid; row++) {
      for (let column = 1; column <= defaultGrid; column++) {
        let div = document.createElement("div");

        div.style.width = `${divSize}px`;
        div.style.height = `${divSize}px`;
        container.appendChild(div);
        div.addEventListener("mouseenter", () => {
          let RGB = rGB();
          div.style.backgroundColor = `rgb(${RGB[0]},${RGB[1]},${RGB[2]})`; //implements RGB randomization through rGB()
        });
      }
    }
  }
});

drawDivs(defaultGrid);

//add event listener to the divs
let divs = document.querySelectorAll("#container div");
divs.forEach((div) => {
  div.addEventListener("mouseenter", () => {
    let RGB = rGB();
    div.style.backgroundColor = `rgb(${RGB[0]},${RGB[1]},${RGB[2]})`;
  });
});
