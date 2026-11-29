const GRID_SIZE = 16;

const container = document.querySelector(".container");

const generateColor = () => {
  // generate random color from 0 - 255 for RGB

  return Math.floor(Math.random() * 255);
};

for (let i = 0; i <= GRID_SIZE; i++) {
  for (let x = 0; x <= GRID_SIZE; x++) {
    const box = document.createElement("div");

    box.addEventListener("mouseenter", () => {
      box.style.backgroundColor = `rgb(${generateColor()} ${generateColor()} ${generateColor()})`;
    });
    box.classList.add("box");
    container.appendChild(box);
  }
}
