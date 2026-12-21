// Topic 5: Function Composition
// Combining two or more small functions so the output of one
// becomes the input of the next function.

function double(number) {
    return number * 2;
}

function addFive(number) {
    return number + 5;
}

// --- Example 1: Direct Composition ---
// First double(10) -> 20, then addFive(20) -> 25
let result = addFive(double(10));
console.log("Direct composition:", result); // 25

// --- Example 2: Reusable Compose Function ---
function compose(f, g) {
    return function (value) {
        return f(g(value));
    };
}

const doubleThenAddFive = compose(addFive, double);
console.log("Using compose():", doubleThenAddFive(10)); // 25
console.log("Using compose():", doubleThenAddFive(4));  // 13
