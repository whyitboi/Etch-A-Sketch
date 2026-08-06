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
function rGB(divId) {
  let opacityDiv = document.getElementById(`divId`);
  let color = opacityDiv.style.backgroundColor;
  //console.log(opacityDiv.style.backgroundColor);
  color = color.replace("rgba(", "").replace(")", "").split(",");
  console.log(color.pop());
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
          div.style.backgroundColor = `rgb(${RGB[0]},${RGB[1]},${RGB[2]},${RGB[3]})`; //implements RGB randomization through rGB()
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
    let RGB = rGB(div.id);
    // div.style.backgroundColor = `rgb(${RGB[0]},${RGB[1]},${RGB[2]},${RGB[3]})`;

    // let opcNew = 0;
    // if (color[3] + 0.1 > 1.0) {
    //   opcNew = color[3];
    // } else opcNew = color[3] + 0.1;
    // opcNew = Number(color.toPrecision(1));

    // console.log(RGB[3]);
    // console.log(opcNew);
  });
});

// let opacityDiv = document.getElementById(`${div.id}`)
// opacityDiv.style.backgroundColor = `rgb(0, 255, 255, ${count})`
