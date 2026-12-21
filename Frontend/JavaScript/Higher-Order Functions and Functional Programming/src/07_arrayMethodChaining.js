// Topic 7: Array Method Chaining
// Connecting multiple array methods (filter -> map -> reduce) in one flow.
// Each method passes its output directly into the next method.

let numbers = [10, 20, 30, 40, 50];

let result = numbers
    .filter(n => n > 20)               // Step 1: [30, 40, 50]
    .map(n => n * 2)                   // Step 2: [60, 80, 100]
    .reduce((total, n) => total + n, 0); // Step 3: 240

console.log("Original array:", numbers); // [10, 20, 30, 40, 50] (unchanged)
console.log("Chained result:", result);  // 240
