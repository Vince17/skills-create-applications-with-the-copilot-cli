#!/usr/bin/env node

const usage = `Usage: node src/calculator.js <number> <operator> <number>
       node src/calculator.js sqrt <number>
Operators: +, -, *, /, %, ^ (also accepts **)
(also accepts × and ÷; use sqrt for square root)`;

// Supported operations: addition (+), subtraction (-), multiplication (* or ×),
// division (/ or ÷), modulo (%), and exponentiation (^ or **).
function validateFiniteOperands(...operands) {
  if (!operands.every(Number.isFinite)) {
    throw new TypeError("Operands must be finite numbers.");
  }
}

function modulo(a, b) {
  validateFiniteOperands(a, b);
  if (b === 0) {
    throw new RangeError("Cannot modulo by zero.");
  }
  return a % b;
}

function power(base, exponent) {
  validateFiniteOperands(base, exponent);
  return base ** exponent;
}

function squareRoot(n) {
  validateFiniteOperands(n);
  if (n < 0) {
    throw new RangeError("Cannot calculate the square root of a negative number.");
  }
  return Math.sqrt(n);
}

const operations = Object.freeze({
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "×": (a, b) => a * b,
  "/": (a, b) => a / b,
  "÷": (a, b) => a / b,
  "%": modulo,
  "^": power,
  "**": power,
});

function calculate(firstNumber, operator, secondNumber) {
  validateFiniteOperands(firstNumber, secondNumber);

  if (!Object.hasOwn(operations, operator)) {
    throw new TypeError(`Unsupported operator: ${operator}`);
  }

  if ((operator === "/" || operator === "÷") && secondNumber === 0) {
    throw new RangeError("Cannot divide by zero.");
  }

  return operations[operator](firstNumber, secondNumber);
}

function main(args) {
  if (
    (args[0] === "sqrt" || args[0] === "√") &&
    args.length === 2 &&
    args[1].trim() !== ""
  ) {
    try {
      console.log(squareRoot(Number(args[1])));
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
    return;
  }

  const [firstInput, operator, secondInput, ...extraArgs] = args;

  if (
    firstInput === undefined ||
    operator === undefined ||
    secondInput === undefined ||
    firstInput.trim() === "" ||
    secondInput.trim() === "" ||
    extraArgs.length > 0
  ) {
    console.error(usage);
    process.exitCode = 1;
    return;
  }

  try {
    console.log(calculate(Number(firstInput), operator, Number(secondInput)));
  } catch (error) {
    console.error(error.message);
    if (
      error instanceof TypeError &&
      error.message.startsWith("Unsupported operator:")
    ) {
      console.error(usage);
    }
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { calculate, modulo, power, squareRoot };
