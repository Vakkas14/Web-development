// Topic 5: Object.freeze()
// Prevents adding, deleting, or changing existing properties of an object.
// Note: It performs a shallow freeze.

"use strict";

let config = {
    appName: "MyApp",
    port: 8080
};

Object.freeze(config);

console.log("Is frozen:", Object.isFrozen(config)); // true

// Attempting to change a frozen property throws a TypeError in strict mode
try {
    config.port = 3000;
} catch (error) {
    console.log("Cannot change frozen object:", error.message);
}

console.log("Config remains:", config);
