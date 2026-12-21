// Topic 2: Functions as Arguments & Callback Functions
// A callback is a function passed into another function to be called later.

// --- Example 1: Passing a function as an argument ---
function greet(name) {
    console.log("Hello " + name);
}

function processUser(callback) {
    let username = "Rahul";
    callback(username); // Runs the function that was passed in
}

// Pass `greet` without parentheses so it runs inside processUser
processUser(greet); // Output: Hello Rahul

// --- Example 2: Synchronous Callback (runs immediately in order) ---
function display(callback) {
    console.log("Starting");
    callback();
    console.log("Completed");
}

display(function () {
    console.log("Doing the work...");
});

// --- Example 3: Asynchronous Callback (runs after a delay) ---
console.log("Start");

setTimeout(function () {
    console.log("Hello after 1 second!");
}, 1000);

console.log("End (does not wait for setTimeout)");
