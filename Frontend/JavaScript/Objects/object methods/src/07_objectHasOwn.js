// Topic 7: Object.hasOwn()
// Checks whether an object directly contains a specified property.
// Returns true or false; does NOT check inherited prototype properties.

let user = {
    name: "Amit",
    age: 21
};

console.log("Has own 'name':", Object.hasOwn(user, "name"));         // true
console.log("Has own 'age':", Object.hasOwn(user, "age"));           // true
console.log("Has own 'city':", Object.hasOwn(user, "city"));         // false
console.log("Has own 'toString':", Object.hasOwn(user, "toString")); // false (inherited)
