const btnMode = document.querySelector(".btn-mode")
const btnClose = document.querySelector(".btn-close")
const btnGreyscale = document.querySelector(".btn-greyscale")
const main = document.querySelector("main")
const figures = document.querySelectorAll("figure")
const modePicker = document.querySelector(".mode-picker")
const colorPicker = document.querySelector(".color-picker")

btnMode.addEventListener("click", () => {
  document.body.classList.toggle("menu-active")
})
btnGreyscale.addEventListener("click", () => {
  document.body.classList.toggle("greyscale")
})
btnClose.addEventListener("click", function () {
  const fcs = document.querySelectorAll(".figcaption-active")
  fcs.forEach(function (fc) {
    fc.classList.remove("figcaption-active")
  })
})

modePicker.addEventListener("change", (e) => {
  console.log(e.target.type)

  if (e.target.type == "color") {
    return
  }

  const bmv = e.target.value
  document.body.style.setProperty("--bm", bmv)
  const fdt = document.querySelector(".footer-display-text")
  fdt.textContent = bmv
})

colorPicker.addEventListener("input", (e) => {
  const cpv = e.target.value
  figures.forEach((figure) => {
    figure.style.backgroundColor = cpv
    const fc = figure.querySelector("figcaption")
    fc.textContent = cpv
    fc.style.backgroundColor = `${cpv}cc`
  })
})

main.addEventListener("click", (e) => {
  const fcp = e.target.closest("figure")
  fcp.classList.toggle("figcaption-active")
})

figures.forEach((figure) => {
  const rc = randBG()
  figure.style.backgroundColor = rc
  figure.querySelector("figcaption span").textContent = rc
})

function randBG() {
  return `rgb(${rn()} ${rn()} ${rn()})`

  function rn() {
    return Math.floor(Math.random() * 200)
  }
}

console.log(randBG())
