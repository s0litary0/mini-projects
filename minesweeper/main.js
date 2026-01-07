const field = document.querySelector(".field")

const cellsNum = 9 * 9

for (let i = 0; i < cellsNum; i++) {
    const cell = document.createElement("div", {class: "cell"})
    field.appendChild(cell)

}