// Topic 4: Pure Functions, Impure Functions & Side Effects
// Pure Function: Same input always gives the same output, and changes nothing outside.
// Impure Function: Depends on or changes external variables (side effects).

// --- Example 1: Pure Function ---
function add(a, b) {
    return a + b;
}

console.log("Pure add(10, 20):", add(10, 20)); // Always 30
console.log("Pure add(10, 20):", add(10, 20)); // Always 30

// --- Example 2: Impure Function (changes external variable) ---
let total = 0;

function addToTotal(value) {
    total += value; // Side effect: modifies `total` outside the function
    return total;
}

console.log("Impure #1:", addToTotal(10)); // 10
console.log("Impure #2:", addToTotal(10)); // 20 (same input, different output!)

// --- Example 3: Avoiding Side Effects on Objects ---
let user = { name: "Rahul", age: 22 };

// Pure way: return a new object instead of changing the original
function updateAge(person, newAge) {
    return {
        ...person,
        age: newAge
    };
}

let updatedUser = updateAge(user, 25);
console.log("Original user age:", user.age);        // 22 (unchanged)
console.log("Updated user age:", updatedUser.age);  // 25
