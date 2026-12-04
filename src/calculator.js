#!/usr/bin/env node

const usage = `Usage: node src/calculator.js <number> <operator> <number>
Operators: +, -, *, / (also accepts × and ÷)`;

// Supported operations: addition (+), subtraction (-), multiplication (* or ×),
// and division (/ or ÷).
const operations = Object.freeze({
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "×": (a, b) => a * b,
  "/": (a, b) => a / b,
  "÷": (a, b) => a / b,
});

function calculate(firstNumber, operator, secondNumber) {
  if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
    throw new TypeError("Operands must be finite numbers.");
  }

  if (!Object.hasOwn(operations, operator)) {
    throw new TypeError(`Unsupported operator: ${operator}`);
  }

  if ((operator === "/" || operator === "÷") && secondNumber === 0) {
    throw new RangeError("Cannot divide by zero.");
  }

  return operations[operator](firstNumber, secondNumber);
}

function main(args) {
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

module.exports = { calculate };
