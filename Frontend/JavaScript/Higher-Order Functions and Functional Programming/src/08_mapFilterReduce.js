// Topic 8: map(), filter(), and reduce()
// Three core functional array methods that do not modify the original array.

// --- 1. map(): Transform every element ---
let numbers = [1, 2, 3, 4, 5];
let doubled = numbers.map(num => num * 2);
console.log("map() doubled:", doubled);   // [2, 4, 6, 8, 10]
console.log("Original:", numbers);        // [1, 2, 3, 4, 5]

// --- 2. filter(): Keep only elements matching a condition ---
let scores = [10, 15, 20, 25, 30, 35];
let highScores = scores.filter(score => score > 20);
console.log("filter() > 20:", highScores); // [25, 30, 35]

// --- 3. reduce(): Combine all elements into a single value ---
let prices = [10, 20, 30, 40];
let total = prices.reduce((sum, price) => sum + price, 0);
console.log("reduce() total:", total);       // 100
