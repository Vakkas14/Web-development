// Topic 4: Object.assign()
// Copies own enumerable properties from one or more source objects into a target object.
// Note: It performs a shallow copy.

let defaults = {
    theme: "light",
    notifications: true
};

let userSettings = {
    theme: "dark"
};

// Pass {} as target so `defaults` is not modified
let finalSettings = Object.assign({}, defaults, userSettings);

console.log("Final Settings:", finalSettings); // { theme: "dark", notifications: true }
console.log("Defaults unchanged:", defaults);    // { theme: "light", notifications: true }
