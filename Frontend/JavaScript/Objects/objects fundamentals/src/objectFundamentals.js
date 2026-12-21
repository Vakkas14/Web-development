// JavaScript Object Fundamentals - Complete Simple Guide
// Uses only plain JavaScript (no external libraries or frameworks).

// 1. Object Literal & Property Types
let user = {
    name: "Priya",              // String
    age: 22,                    // Number
    isActive: true,             // Boolean
    skills: ["HTML", "JS"],     // Array
    address: {                  // Nested Object
        city: "Pune",
        pincode: 411001
    },
    salary: null                // Null
};
console.log("User:", user.name, "| Skills:", user.skills);

// 2. Object Methods & `this`
let person = {
    name: "Rahul",
    age: 25,

    greet() {
        console.log("Hello, my name is " + this.name + " and I am " + this.age + ".");
    }
};
person.greet();

// 3. Dot vs. Bracket Notation
let course = {
    title: "JavaScript",
    "course duration": "8 weeks"
};
console.log("Dot notation:", course.title);
console.log("Bracket notation:", course["course duration"]);

let key = "title";
console.log("Dynamic key:", course[key]);

// 4. Updating, Adding & Deleting Properties
let student = {
    name: "Amit",
    age: 21,
    city: "Pune"
};
student.age = 22;           // Update
student.grade = "A";        // Add
delete student.city;        // Delete
console.log("Updated student:", student);

// 5. Nested Objects
console.log("User city:", user.address.city);

// 6. Arrays of Objects
let students = [
    { name: "Amit", marks: 85 },
    { name: "Priya", marks: 90 },
    { name: "Rahul", marks: 78 }
];

for (let s of students) {
    console.log(s.name + " scored " + s.marks);
}
