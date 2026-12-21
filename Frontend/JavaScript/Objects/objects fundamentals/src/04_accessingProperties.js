// Topic 4: Accessing Object Properties (Dot vs. Bracket Notation)
// 1) Dot notation: obj.key (clean and common)
// 2) Bracket notation: obj["key"] (needed for dynamic keys or keys with spaces)

let student = {
    name: "Amit",
    age: 21,
    "full course": "JavaScript"
};

// Dot notation
console.log("Dot notation:", student.name);
console.log("Dot notation:", student.age);

// Bracket notation (for keys with spaces)
console.log("Bracket notation:", student["full course"]);

// Dynamic property access using a variable
let key = "name";
console.log("Dynamic key:", student[key]);
