// Topic 1: Higher-Order Functions (HOFs)
// A Higher-Order Function either:
// 1) Takes another function as an argument, OR
// 2) Returns a new function as its result.

// --- Example 1: Accepting a function as an argument ---
function calculate(a, b, operation) {
    return operation(a, b);
}

function add(x, y) {
    return x + y;
}

function multiply(x, y) {
    return x * y;
}

console.log("Add:", calculate(10, 20, add));         // 30
console.log("Multiply:", calculate(10, 20, multiply)); // 200

// --- Example 2: Returning a function ---
function createGreeter(greeting) {
    return function (name) {
        return greeting + ", " + name + "!";
    };
}

const sayHello = createGreeter("Hello");
console.log(sayHello("Rahul")); // Hello, Rahul!
console.log(sayHello("Priya")); // Hello, Priya!
