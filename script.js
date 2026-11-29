/**
 * etch-a-sketch project created for the odin project.
 *
 * Created By: Asad Bashir
 */

// Dom elements & eventListeners
const container = document.querySelector(".container");
const resizeBtn = document.querySelector(".resize-btn");
resizeBtn.addEventListener("click", () => {
  // net new size of grid from user
  const newSize = Number(prompt("Enter new size of grid"));

  //remove all existing boxes
  const boxes = document.querySelectorAll(".box");
  boxes.forEach((box) => box.remove());

  if (newSize > 100 || newSize <= 0) {
    grid_size = DEFAULT_GRID_SIZE;
  } else {
    grid_size = newSize;
  }

  initialize();
});

// main logic
const DEFAULT_GRID_SIZE = 16; // default size of grid
let grid_size = DEFAULT_GRID_SIZE;

function initialize() {
  for (let i = 0; i < grid_size; i++) {
    for (let x = 0; x < grid_size; x++) {
      generateBox();
    }
  }
}

function generateColor() {
  // generate random color from 0 - 255 for RGB
  return Math.floor(Math.random() * 255);
}

function generateBox() {
  const box = document.createElement("div");

  box.addEventListener("mouseenter", () => {
    box.style.backgroundColor = `rgb(${generateColor()} ${generateColor()} ${generateColor()})`;
  });
  box.classList.add("box");

  box.style.flex = `0 0 calc((100% - ${(grid_size - 1) * 1}rem) / ${grid_size})`;

  // flex: 0 0 calc(100% / 16);
  container.appendChild(box);
}

initialize();
