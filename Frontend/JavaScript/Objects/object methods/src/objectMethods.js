// JavaScript Object Methods - Complete Simple Guide
// Uses only plain JavaScript (no external libraries or frameworks).

"use strict";

let student = {
    name: "Amit",
    age: 21,
    course: "JavaScript"
};

// 1. Object.keys() -> gets all property names
console.log("Keys:", Object.keys(student));

// 2. Object.values() -> gets all property values
console.log("Values:", Object.values(student));

// 3. Object.entries() -> gets [key, value] pairs
console.log("Entries:", Object.entries(student));

// 4. Object.assign() -> copies/merges objects into a new object
let defaults = { theme: "light", notifications: true };
let custom = { theme: "dark" };
let settings = Object.assign({}, defaults, custom);
console.log("Merged settings:", settings);

// 5. Object.freeze() -> stops adding, deleting, or changing properties
let appInfo = { name: "MyApp", version: "1.0" };
Object.freeze(appInfo);
try {
    appInfo.version = "2.0";
} catch (error) {
    console.log("Freeze blocked change:", error.message);
}

// 6. Object.seal() -> stops adding/deleting, but allows updating existing values
let profile = { username: "amit", status: "online" };
Object.seal(profile);
profile.status = "away"; // Allowed
console.log("Updated sealed profile:", profile);

// 7. Object.hasOwn() -> checks if a property belongs directly to the object
console.log("Has own 'name':", Object.hasOwn(student, "name"));         // true
console.log("Has own 'toString':", Object.hasOwn(student, "toString")); // false
