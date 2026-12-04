const test = require("node:test");
const assert = require("node:assert/strict");
const { calculate, modulo, power, squareRoot } = require("../calculator");

test("adds numbers, including the image example", () => {
  assert.equal(calculate(2, "+", 3), 5);
  assert.equal(calculate(1.25, "+", 2.5), 3.75);
  assert.equal(calculate(-4, "+", 4), 0);
});

test("subtracts numbers, including the image example", () => {
  assert.equal(calculate(10, "-", 4), 6);
  assert.equal(calculate(3.5, "-", 5), -1.5);
  assert.equal(calculate(-4, "-", -7), 3);
});

test("multiplies numbers, including the image example", () => {
  assert.equal(calculate(45, "*", 2), 90);
  assert.equal(calculate(3, "×", 4), 12);
  assert.equal(calculate(-2.5, "*", 4), -10);
  assert.equal(calculate(9, "*", 0), 0);
});

test("divides numbers, including the image example", () => {
  assert.equal(calculate(20, "/", 5), 4);
  assert.equal(calculate(9, "÷", 3), 3);
  assert.equal(calculate(7, "/", 2), 3.5);
  assert.equal(calculate(-12, "/", 3), -4);
});

test("rejects division by positive or negative zero", () => {
  assert.throws(() => calculate(1, "/", 0), {
    name: "RangeError",
    message: "Cannot divide by zero.",
  });
  assert.throws(() => calculate(1, "÷", -0), {
    name: "RangeError",
    message: "Cannot divide by zero.",
  });
});

test("calculates modulo and rejects a zero divisor", () => {
  assert.equal(modulo(5, 2), 1);
  assert.equal(modulo(10, 3), 1);
  assert.equal(modulo(-10, 3), -1);
  assert.equal(calculate(5, "%", 2), 1);
  assert.equal(calculate(10, "%", 3), 1);
  assert.throws(() => modulo(1, 0), {
    name: "RangeError",
    message: "Cannot modulo by zero.",
  });
  assert.throws(() => calculate(1, "%", -0), {
    name: "RangeError",
    message: "Cannot modulo by zero.",
  });
});

test("calculates powers", () => {
  assert.equal(power(2, 3), 8);
  assert.equal(power(2, -2), 0.25);
  assert.equal(calculate(2, "^", 3), 8);
  assert.equal(calculate(2, "**", 3), 8);
});

test("calculates square roots and rejects negative numbers", () => {
  assert.equal(squareRoot(16), 4);
  assert.equal(squareRoot(9), 3);
  assert.equal(squareRoot(0), 0);
  assert.throws(() => squareRoot(-1), {
    name: "RangeError",
    message: "Cannot calculate the square root of a negative number.",
  });
});

test("rejects non-finite operands", () => {
  for (const operand of [NaN, Infinity, -Infinity]) {
    assert.throws(() => calculate(operand, "+", 1), {
      name: "TypeError",
      message: "Operands must be finite numbers.",
    });
  }
});

test("rejects unsupported operators, including inherited object keys", () => {
  for (const operator of ["sqrt", "constructor", "toString", "__proto__"]) {
    assert.throws(() => calculate(1, operator, 2), {
      name: "TypeError",
      message: `Unsupported operator: ${operator}`,
    });
  }
});
