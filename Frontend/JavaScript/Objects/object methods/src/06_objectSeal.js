// Topic 6: Object.seal()
// Prevents adding or deleting properties,
// BUT allows updating existing writable properties.

"use strict";

let user = {
    name: "Amit",
    status: "active"
};

Object.seal(user);

console.log("Is sealed:", Object.isSealed(user)); // true

// Allowed: updating an existing property
user.status = "offline";
console.log("Updated status:", user);

// Not allowed: adding a new property
try {
    user.role = "admin";
} catch (error) {
    console.log("Cannot add property:", error.message);
}

// Not allowed: deleting an existing property
try {
    delete user.name;
} catch (error) {
    console.log("Cannot delete property:", error.message);
}
