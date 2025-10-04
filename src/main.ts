function add(a: number = 0, b: number = 0): number {
  return a + b;

}
console.log(add(3, 5));

function divide(a: number, b: number = 1): number | null {
  return b === 0 ? null : a / b;

}

console.log(divide(10, 2));

function subtract(a: number = 0, b: number = 0): number {
  return a - b; 
}

console.log(subtract(100, 20));

function multiply(a: number, b: number): number {
  return a * b;
}

console.log(add(3, 5));

// Function overloads for calculating squares or summing arrays
function calculate(value: number): number;
function calculate(values: number[]): number;
 
function calculate(input: number | number[]): number {
  if (typeof input === "number") {
    return input ** 2;
  } else {
    return input.reduce((acc, val) => acc + val, 0);
  }
}

console.log(calculate(5));
