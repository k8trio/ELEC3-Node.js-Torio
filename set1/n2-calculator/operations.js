// TORIO, NATHALIE KATE LALUAN
// IV-BSIT-B
// N2: Modular Calculator
// November 29, 2026
 
function add(a, b) {
  return a + b;
}
 
function subtract(a, b) {
  return a - b;
}
 
function multiply(a, b) {
  return a * b;
}
 
function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero.');
  }
  return a / b;
}
 
function average(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total / numbers.length;
}
 
module.exports = { add, subtract, multiply, divide, average };