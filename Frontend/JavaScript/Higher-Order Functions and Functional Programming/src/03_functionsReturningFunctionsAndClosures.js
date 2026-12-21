// Topic 3: Functions Returning Functions & Closures
// When an outer function returns an inner function, the inner function
// still remembers the outer function's variables. This is called a Closure.

// --- Example 1: Multiplier Factory ---
function multiplier(factor) {
    return function (number) {
        return number * factor; // Remembers `factor`
    };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log("Double 10:", double(10)); // 20
console.log("Triple 10:", triple(10)); // 30

// --- Example 2: Simple Counter Using Closure ---
function createCounter() {
    let count = 0; // Private variable

    return function () {
        count = count + 1;
        return count;
    };
}

const counter = createCounter();
console.log("Count 1:", counter()); // 1
console.log("Count 2:", counter()); // 2
console.log("Count 3:", counter()); // 3
