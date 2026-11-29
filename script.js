const screen = document.getElementById('screen');
let expr = '';

function press(v) {
    if (expr === 'Error') expr = '';

    if (v === 'C') {
        expr = '';
    } else if (v === '⌫') {
        expr = expr.slice(0, -1);
    } else if (v === '=') {
        expr = calculate(expr);
    } else if (v === '√') {
        expr += '√(';
    } else {
        expr += v;
    }

    screen.textContent = expr || '0';
}