const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";
let operator = "";
let firstValue = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "C") {
            currentInput = "";
            firstValue = "";
            operator = "";
            display.innerText = "0";
            return;
        }

        if (value === "=") {
            if (firstValue && operator && currentInput) {
                let result = calculate(
                    parseFloat(firstValue),
                    parseFloat(currentInput),
                    operator
                );
                display.innerText = result;
                currentInput = result.toString();
                operator = "";
                firstValue = "";
            }
            return;
        }

        if (["+", "−", "×", "÷"].includes(value)) {
            operator = value;
            firstValue = currentInput;
            currentInput = "";
            return;
        }

        currentInput += value;
        display.innerText = currentInput;
    });
});

function calculate(a, b, op) {
    if (op === "+") return a + b;
    if (op === "−") return a - b;
    if (op === "×") return a * b;
    if (op === "÷") return b !== 0 ? a / b : "Error";
}