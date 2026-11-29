// TORIO, NATHALIE KATE LALUAN
// IV-BSIT-B
// N2: Modular Calculator
// November 29, 2026

const os = require('os');                       // built-in module
const operations = require('./operations');     // my custom modules
const { formatResult } = require('./formatter');
 
const operation = process.argv[2];
const numbers = process.argv.slice(3).map(Number);   // turn text into numbers
 
console.log('Calculator run by: ' + os.userInfo().username); //yung name ng user sa laptop
 
const validOperations = ['add', 'subtract', 'multiply', 'divide', 'average'];
 
if (!validOperations.includes(operation)) {
  console.log('Error: unknown operation "' + operation + '".');
  console.log('Use: add, subtract, multiply, divide, or average.');
} else if (numbers.length === 0 || numbers.some(isNaN)) {
  console.log('Error: please give valid numbers. Example: node index.js add 12 8');
} else if (operation !== 'average' && numbers.length < 2) {
  console.log('Error: this operation needs two numbers.');
} else {
  try {
    let result;
    if (operation === 'average') {
      result = operations.average(numbers);
    } else {
      result = operations[operation](numbers[0], numbers[1]);
    }
    console.log(formatResult(operation, numbers, result));
  } catch (error) {
    console.log('Error: ' + error.message);   // sampol: division by zero
  }
}
