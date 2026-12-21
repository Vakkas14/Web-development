// Topic 6: Declarative vs. Imperative Programming
// Goal: Get all numbers greater than 20 from the array.

let numbers = [10, 20, 30, 40, 50];

// --- 1. Imperative Approach (HOW to do it step-by-step) ---
let imperativeResult = [];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 20) {
        imperativeResult.push(numbers[i]);
    }
}
console.log("Imperative result:", imperativeResult); // [30, 40, 50]

// --- 2. Declarative Approach (WHAT result we want) ---
let declarativeResult = numbers.filter(number => number > 20);
console.log("Declarative result:", declarativeResult); // [30, 40, 50]
