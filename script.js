const display = document.getElementById("display");

let first = "";
let operator = "";
let second = "";

function press(value) {
display.value += value;
if (operator === "") {
    first += value;
} else {
    second += value;
}
}
function setOperator(op) {
    if (operator === "" && display.value !== "") {
    operator = op;
    display.value += op;
}
}
function calculate() {
if (first !== "" && operator !== "" && second !== "") {
    const a = parseFloat(first);
    const b = parseFloat(second);
    let result = 0;

    if (!isNaN(a) && !isNaN(b)) {
    if (operator === "+") result = a + b;
    else if (operator === "-") result = a - b;
    else if (operator === "*") result = a * b;
    else if (operator === "/") {
        if (b === 0) {
        alert("Cannot divide by zero");
        return;
        }
        result = a / b;
    }
    display.value = result;

    first = result.toString();
    second = "";
    operator = "";
    }
 }
}
