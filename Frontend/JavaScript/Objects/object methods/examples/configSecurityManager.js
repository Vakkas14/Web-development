// Simple Real-World Example: App Settings & User Profile Manager
// Demonstrates: Object.assign(), Object.keys(), Object.values(),
// Object.entries(), Object.hasOwn(), Object.freeze(), and Object.seal().

"use strict";

// 1. Merge default settings with user settings using Object.assign()
let defaultSettings = {
    theme: "light",
    language: "English",
    notifications: true
};

let userSettings = {
    theme: "dark"
};

let finalSettings = Object.assign({}, defaultSettings, userSettings);
console.log("Merged Settings:", finalSettings);

// 2. Inspect keys, values, and entries
console.log("Keys:", Object.keys(finalSettings));
console.log("Values:", Object.values(finalSettings));

console.log("\n--- Settings List ---");
for (let [key, value] of Object.entries(finalSettings)) {
    console.log(key + ": " + value);
}

// 3. Check own property using Object.hasOwn()
console.log("\nHas 'theme'?", Object.hasOwn(finalSettings, "theme"));       // true
console.log("Has 'fontSize'?", Object.hasOwn(finalSettings, "fontSize")); // false

// 4. Protect constants with Object.freeze() (no changes allowed)
let appInfo = {
    appName: "StudentPortal",
    version: "1.0"
};
Object.freeze(appInfo);

try {
    appInfo.version = "2.0";
} catch (error) {
    console.log("\nFreeze blocked update:", error.message);
}

// 5. Protect structure with Object.seal() (updates allowed, add/delete blocked)
let userStatus = {
    username: "amit21",
    online: false
};
Object.seal(userStatus);

userStatus.online = true; // Allowed!
console.log("Updated sealed object:", userStatus);

try {
    userStatus.role = "admin"; // Not allowed!
} catch (error) {
    console.log("Seal blocked new property:", error.message);
}
