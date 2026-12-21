// Topic 2: Object.values()
// Returns an array containing all own enumerable property values of an object.

let student = {
    name: "Amit",
    age: 21,
    course: "JavaScript"
};

let values = Object.values(student);
console.log("Values:", values); // ["Amit", 21, "JavaScript"]

// Looping through values
values.forEach(value => {
    console.log("Value:", value);
});
