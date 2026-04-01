function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

/**
 * Divides a by b. Throws if b is zero to prevent Infinity/NaN leaking to clients.
 * @param {number} a - Numerator.
 * @param {number} b - Denominator (must not be zero).
 * @returns {number}
 */
function divide(a, b) {
  if (b === 0) {
    throw new Error('division by zero');
  }
  return a / b;
}

module.exports = { add, subtract, multiply, divide };
