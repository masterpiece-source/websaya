let currentInput = '';
let resultDisplayed = false;

function press(key) {
    if (resultDisplayed) {
        currentInput = '';
        resultDisplayed = false;
    }
    currentInput += key;
    updateDisplay(currentInput);
}

function clearDisplay() {
    currentInput = '';
    updateDisplay('0');
}

function calculate() {
    try {
        let evalResult = eval(currentInput);
        updateDisplay(evalResult);
        currentInput = evalResult.toString();
        resultDisplayed = true;
    } catch (e) {
        updateDisplay('Error');
        currentInput = '';
        resultDisplayed = true;
    }
}

function updateDisplay(value) {
    document.getElementById('display').textContent = value;
}
