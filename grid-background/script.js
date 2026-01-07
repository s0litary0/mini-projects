const grid = document.querySelector(".background-grid")

const styles = window.getComputedStyle(grid)
let cols = styles.gridTemplateColumns.split(" ").length
let rows = styles.gridTemplateRows.split(" ").length

for (let i = 0; i < rows * cols; i++) {
    const square = document.createElement("div")
    square.classList.add("background-grid__square")
    grid.appendChild(square)
}

const handleClick = (event) => {
    if (event.target.tagName === "MAIN") return
    event.target.classList.toggle("active")
}

grid.addEventListener("click", handleClick)

// const handleMouseOver = (event) => {
//     if (event.target.tagName === "MAIN") return

//     event.target.classList.add("background-grid__square--hovered")

//     // setTimeout(event.target.classList.remove("background-grid__square--hovered"), 1000)

//     // console.log(event.target)
// }

// grid.addEventListener("mouseover", handleMouseOver)
