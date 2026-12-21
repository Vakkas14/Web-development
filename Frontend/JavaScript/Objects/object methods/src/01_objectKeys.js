// Topic 1: Object.keys()
// Returns an array containing all own enumerable property names (keys) of an object.

let student = {
    name: "Amit",
    age: 21,
    course: "JavaScript"
};

let keys = Object.keys(student);
console.log("Keys:", keys); // ["name", "age", "course"]

// Looping through keys
keys.forEach(key => {
    console.log("Key:", key);
});
