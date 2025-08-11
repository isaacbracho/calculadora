let resultDisplay = document.getElementById('result');

function appendToDisplay(value) {
    resultDisplay.value += value;
}

function clearDisplay() {
    resultDisplay.value = '';
}

function calculate() {
    try {
        resultDisplay.value = eval(resultDisplay.value);
    } catch (e) {
        resultDisplay.value = 'Error';
    }
}

function squareRoot() {
    try {
        let value = parseFloat(resultDisplay.value);
        if (value >= 0) {
            resultDisplay.value = Math.sqrt(value);
        } else {
            resultDisplay.value = 'Error';
        }
    } catch (e) {
        resultDisplay.value = 'Error';
    }
}

function trigonometric(func) {
    try {
        let value = parseFloat(resultDisplay.value);
        let radians = value * (Math.PI / 180); // Convertir grados a radianes
        switch (func) {
            case 'sin':
                resultDisplay.value = Math.sin(radians);
                break;
            case 'cos':
                resultDisplay.value = Math.cos(radians);
                break;
            case 'tan':
                resultDisplay.value = Math.tan(radians);
                break;
        }
    } catch (e) {
        resultDisplay.value = 'Error';
    }
}