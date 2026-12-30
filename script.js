
// Getting HTML elements
const result = document.getElementById("result");
const history = document.getElementById("history");
const buttons = document.querySelectorAll("button");

// Calculator expression
let expression = "";


// Display function
function updateDisplay() {

    result.value = expression || "0";

    // Live result preview
    if (expression === "") {
        history.textContent = "";
        return;
    }

    try {

        // Only allow mathematical characters
        if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        // Do not calculate incomplete expressions
        if (/[+\-*/.]$/.test(expression)) {
            history.textContent = "";
            return;
        }

        const answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid result");
        }

        history.textContent = "= " + formatNumber(answer);

    } catch (error) {
        history.textContent = "";

    }

}


// Format result
function formatNumber(number) {

    return Number.parseFloat(number.toPrecision(12)).toString();

}


// Add value to expression
function appendValue(value) {

    // Prevent multiple decimal points in one number
    if (value === ".") {

        const lastNumber = expression.split(/[+\-*/]/).pop();

        if (lastNumber.includes(".")) {
            return;
        }

        if (lastNumber === "") {
            expression += "0";
        }

    }

    expression += value;

    updateDisplay();

}


// Clear calculator
function clearCalculator() {

    expression = "";

    history.textContent = "";

    updateDisplay();

}


// Delete last character
function deleteLast() {

    expression = expression.slice(0, -1);

    updateDisplay();

}


// Percentage function
function calculatePercentage() {

    const match = expression.match(/(\d+\.?\d*)$/);

    if (!match) {
        return;
    }

    const number = Number(match[0]);

    const percentage = number / 100;

    expression = expression.slice(0, -match[0].length)
        + percentage;

    updateDisplay();

}


// Positive / Negative function
function changeSign() {

    const match = expression.match(/(\d+\.?\d*)$/);

    if (!match) {
        return;
    }

    const number = Number(match[0]);

    const changedNumber = number * -1;

    expression = expression.slice(0, -match[0].length)
        + "(" + changedNumber + ")";

    updateDisplay();

}


// Calculate final result
function calculateResult() {

    if (expression === "") {
        return;
    }

    try {

        // Validate expression
        if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Cannot divide by zero");
        }

        history.textContent = expression + " =";

        expression = formatNumber(answer);

        result.value = expression;

    } catch (error) {

        history.textContent = "Invalid calculation";

        expression = "";

        result.value = "Error";

    }

}


// Button click events
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const value = button.dataset.value;

        const action = button.dataset.action;

        if (action === "clear") {

            clearCalculator();

        }

        else if (action === "delete") {

            deleteLast();

        }

        else if (action === "calculate") {

            calculateResult();

        }

        else if (action === "sign") {

            changeSign();

        }

        else if (value === "%") {

            calculatePercentage();

        }

        else if (value !== undefined) {

            appendValue(value);

        }

    });

});


// Keyboard support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (/^[0-9]$/.test(key) || key === ".") {

        appendValue(key);

    }

    else if (["+", "-", "*", "/", "(", ")"].includes(key)) {

        appendValue(key);

    }

    else if (key === "Enter" || key === "=") {

        event.preventDefault();

        calculateResult();

    }

    else if (key === "Backspace") {

        deleteLast();

    }

    else if (key === "Escape") {

        clearCalculator();

    }

    else if (key === "%") {

        calculatePercentage();

    }

});


// Initial display
updateDisplay();
