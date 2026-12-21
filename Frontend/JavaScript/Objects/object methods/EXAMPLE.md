# Example: App Settings & User Profile Manager

## Problem Statement

An application needs to combine default settings with a user's custom preferences, display all keys and values, check if specific settings exist, lock app version constants so they cannot be changed, and allow updating a user's online status without letting new properties be added.

---

## Solution Approach

1. **`Object.assign()`:** Merge `defaultSettings` and `userSettings` into a new object `{}` so `defaultSettings` stays unchanged.
2. **`Object.keys()`, `Object.values()`, `Object.entries()`:** Inspect and print all keys, values, and `key: value` pairs.
3. **`Object.hasOwn()`:** Check whether `"theme"` and `"fontSize"` belong directly to `finalSettings`.
4. **`Object.freeze()`:** Freeze `appInfo` so `appInfo.version` cannot be modified.
5. **`Object.seal()`:** Seal `userStatus` so `userStatus.online` can still be updated, while adding `userStatus.role` is blocked.

---

## Complete Code

Source file: [`examples/configSecurityManager.js`](./examples/configSecurityManager.js)

```javascript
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
```

---

## Step-by-Step Explanation

1. `Object.assign({}, defaultSettings, userSettings)` overrides `theme` with `"dark"` while keeping `language` and `notifications` from `defaultSettings`.
2. `Object.keys`, `Object.values`, and `Object.entries` list the property names, values, and pairs cleanly.
3. `Object.hasOwn` returns `true` for `"theme"` and `false` for `"fontSize"`.
4. `Object.freeze(appInfo)` blocks changing `appInfo.version`, throwing a `TypeError` in `"use strict"` mode.
5. `Object.seal(userStatus)` allows `userStatus.online = true`, but blocks adding a new property `userStatus.role`.

---

## Expected Output

Running `node examples/configSecurityManager.js` produces:

```text
Merged Settings: { theme: 'dark', language: 'English', notifications: true }
Keys: [ 'theme', 'language', 'notifications' ]
Values: [ 'dark', 'English', true ]

--- Settings List ---
theme: dark
language: English
notifications: true

Has 'theme'? true
Has 'fontSize'? false

Freeze blocked update: Cannot assign to read only property 'version' of object '#<Object>'
Updated sealed object: { username: 'amit21', online: true }
Seal blocked new property: Cannot add property role, object is not extensible
```
