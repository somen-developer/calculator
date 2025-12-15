const num = document.querySelectorAll(".number")
const operator = document.querySelectorAll(".operator")
const display = document.querySelector("#display")
const equal = document.querySelector("#equal")
const allremove = document.querySelector("#all-remove")
const percentage = document.querySelector("#percentage")
const clear = document.querySelector("#clear")
const decimal = document.querySelector("#decimal")


let num1 = 0
let num2 = 0
let oper = ""
let result = 0


num.forEach((item) => {
  item.addEventListener("click", () => {
    display.value += item.innerHTML
    // console.log(item)
  })
})

operator.forEach((item) => {
  item.addEventListener("click", () => {
    oper = item.innerHTML
    num1 = Number(display.value)
    display.value = ""
    // console.log("num1", num1)
    // console.log("oper", oper)
  })
})

equal.addEventListener("click", () => {
  num2 = Number(display.value)
  // console.log("num2", num2)

  if (oper === "+") { result = num1 + num2 }

  else if (oper === "-") { result = num1 - num2 }

  else if (oper === "X") { result = num1 * num2 }

  else if (oper === "/") { result = num1 / num2 }

  display.value = result
})

allremove.addEventListener("click", () => {
  display.value = ""
})

percentage.addEventListener("click", () => {
  display.value = display.value / 100
})

clear.addEventListener("click", () => {

  if (display.value === "Infinity" ||
    display.value === "-Infinity" ||
    display.value === "NaN")
    display.value = ""

  else
    display.value = display.value.slice(0, -1)
})


decimal.addEventListener("click", () => {
  if (!display.value.includes("."))
    display.value += decimal.innerHTML
})