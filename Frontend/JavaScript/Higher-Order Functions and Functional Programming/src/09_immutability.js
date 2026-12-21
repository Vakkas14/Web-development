// Topic 9: Immutability
// Immutability means not changing existing arrays or objects directly.
// Instead, we create a new copy with the updated values.

// --- 1. Immutable Array Update (using spread ...) ---
let numbers = [10, 20, 30];
let newNumbers = [...numbers, 40];

console.log("Original array:", numbers);    // [10, 20, 30]
console.log("New array:", newNumbers);      // [10, 20, 30, 40]

// --- 2. Shallow Copy vs Deep Copy for Objects ---
let user = {
    name: "Rahul",
    address: {
        city: "Pune"
    }
};

// Shallow copy updates top-level properties safely
let shallowUser = { ...user, name: "Amit" };
console.log("Original name:", user.name);        // Rahul
console.log("Shallow copy name:", shallowUser.name); // Amit

// Deep copy (structuredClone) also separates nested objects
let deepUser = structuredClone(user);
deepUser.address.city = "Mumbai";
console.log("Original city:", user.address.city);    // Pune
console.log("Deep copy city:", deepUser.address.city); // Mumbai
