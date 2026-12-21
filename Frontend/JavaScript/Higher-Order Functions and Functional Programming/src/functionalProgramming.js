/**
 * @file functionalProgramming.js
 * @description Clean, well-commented implementation of JavaScript Higher-Order Functions
 * and Functional Programming concepts: HOFs, callbacks, closures, pure functions,
 * function composition, declarative chaining (filter/map/reduce), and immutability.
 */

"use strict";

// ============================================================================
// 1. Higher-Order Functions: Accepting Functions as Arguments (Callbacks)
// ============================================================================

/**
 * Higher-Order Function that applies a binary operation callback to two numbers.
 * @param {number} a
 * @param {number} b
 * @param {Function} operation
 * @returns {number}
 */
function calculate(a, b, operation) {
    if (typeof a !== "number" || typeof b !== "number" || Number.isNaN(a) || Number.isNaN(b)) {
        throw new TypeError("Operands a and b must be valid numbers.");
    }
    if (typeof operation !== "function") {
        throw new TypeError("Operation must be a function callback.");
    }
    return operation(a, b);
}

const add = (x, y) => x + y;
const multiply = (x, y) => x * y;

// ============================================================================
// 2. Higher-Order Functions: Returning Functions (Closures)
// ============================================================================

/**
 * Creates a customized multiplier function that remembers `factor` via closure.
 * @param {number} factor
 * @returns {Function}
 */
function createMultiplier(factor) {
    if (typeof factor !== "number" || Number.isNaN(factor)) {
        throw new TypeError("Factor must be a valid number.");
    }
    return function (number) {
        return number * factor;
    };
}

// ============================================================================
// 3. Pure Functions & Immutability (Avoiding Side Effects)
// ============================================================================

/**
 * Pure function: updates a user's age without mutating the original object.
 * @param {Object} user
 * @param {number} newAge
 * @returns {Object} New user object with updated age.
 */
function updateAgeImmutably(user, newAge) {
    if (!user || typeof user !== "object") {
        throw new TypeError("User must be a valid object.");
    }
    if (typeof newAge !== "number" || newAge < 0) {
        throw new RangeError("Age must be a non-negative number.");
    }
    return {
        ...user,
        age: newAge
    };
}

/**
 * Deep-clones an object using structuredClone so nested mutations never leak.
 * @param {Object} data
 * @returns {Object}
 */
function deepClone(data) {
    return structuredClone(data);
}

// ============================================================================
// 4. Function Composition
// ============================================================================

/**
 * Composes multiple single-argument functions from right to left: compose(f, g)(x) === f(g(x)).
 * @param {...Function} fns
 * @returns {Function}
 */
function compose(...fns) {
    if (fns.some((fn) => typeof fn !== "function")) {
        throw new TypeError("All arguments to compose must be functions.");
    }
    return function (initialValue) {
        return fns.reduceRight((acc, fn) => fn(acc), initialValue);
    };
}

// ============================================================================
// 5. Declarative Array Method Chaining: filter() -> map() -> reduce()
// ============================================================================

/**
 * Filters values > threshold, doubles them, and computes their sum declaratively.
 * @param {number[]} numbers
 * @param {number} threshold
 * @returns {number}
 */
function processNumbersPipeline(numbers, threshold) {
    if (!Array.isArray(numbers)) {
        throw new TypeError("Input must be an array of numbers.");
    }
    return numbers
        .filter((n) => n > threshold)
        .map((n) => n * 2)
        .reduce((total, n) => total + n, 0);
}

// ============================================================================
// Demonstration Runner
// ============================================================================

function runFunctionalDemo() {
    console.log("=== 1. HOFs & Callbacks ===");
    console.log("calculate(10, 20, add):", calculate(10, 20, add));
    console.log("calculate(10, 20, multiply):", calculate(10, 20, multiply));

    console.log("\n=== 2. Functions Returning Functions (Closures) ===");
    const double = createMultiplier(2);
    const triple = createMultiplier(3);
    console.log("double(10):", double(10));
    console.log("triple(10):", triple(10));

    console.log("\n=== 3. Pure Functions & Immutability ===");
    const originalUser = { name: "Rahul", age: 22, address: { city: "Pune" } };
    const updatedUser = updateAgeImmutably(originalUser, 25);
    console.log("Original user age:", originalUser.age);
    console.log("Updated user age:", updatedUser.age);

    const clonedUser = deepClone(originalUser);
    clonedUser.address.city = "Mumbai";
    console.log("Original city after deepClone edit:", originalUser.address.city);
    console.log("Cloned city:", clonedUser.address.city);

    console.log("\n=== 4. Function Composition ===");
    const addFive = (n) => n + 5;
    const addFiveAfterDouble = compose(addFive, double);
    console.log("compose(addFive, double)(10):", addFiveAfterDouble(10));

    console.log("\n=== 5. Declarative Array Method Chaining ===");
    const nums = [10, 20, 30, 40, 50];
    console.log("Pipeline result (n > 20, * 2, sum):", processNumbersPipeline(nums, 20));
    console.log("Original array untouched:", nums);

    console.log("\n=== 6. Error Handling Demo ===");
    try {
        calculate(10, 20, "notAFunction");
    } catch (err) {
        console.log("Caught expected error:", err.message);
    }
}

runFunctionalDemo();
