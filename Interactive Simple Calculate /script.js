
function getNumbers() {
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);

    if (isNaN(a) || isNaN(b)) {
        document.getElementById("result").innerHTML =
            "Please enter both numbers.";
        return null;
    }

    return [a, b];
}

function displayResult(value) {
    document.getElementById("result").innerHTML =
        "Result: " + value;
}

// Addition
function addition() {
    let numbers = getNumbers();
    if (numbers === null) return;

    displayResult(numbers[0] + numbers[1]);
}

// Subtraction
function subtraction() {
    let numbers = getNumbers();
    if (numbers === null) return;

    displayResult(numbers[0] - numbers[1]);
}

// Multiplication
function multiplication() {
    let numbers = getNumbers();
    if (numbers === null) return;

    displayResult(numbers[0] * numbers[1]);
}

// Division
function division() {
    let numbers = getNumbers();
    if (numbers === null) return;

    if (numbers[1] === 0) {
        document.getElementById("result").innerHTML =
            "Cannot divide by zero!";
        return;
    }

    displayResult(numbers[0] / numbers[1]);
}

// Event Listeners
document.getElementById("add")
    .addEventListener("click", addition);

document.getElementById("subtract")
    .addEventListener("click", subtraction);

document.getElementById("multiply")
    .addEventListener("click", multiplication);

document.getElementById("divide")
    .addEventListener("click", division);
