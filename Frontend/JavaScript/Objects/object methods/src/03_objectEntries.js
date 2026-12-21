// Topic 3: Object.entries()
// Returns an array of [key, value] pairs for an object's own enumerable properties.

let student = {
    name: "Amit",
    age: 21,
    course: "JavaScript"
};

let entries = Object.entries(student);
console.log("Entries:", entries);
// [["name", "Amit"], ["age", 21], ["course", "JavaScript"]]

// Looping through both key and value together
entries.forEach(([key, value]) => {
    console.log(key + ":", value);
});
