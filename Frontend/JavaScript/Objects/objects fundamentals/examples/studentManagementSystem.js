// Simple Real-World Example: Student Profile & Marks Manager
// Demonstrates: Object Literal, Nested Object, Method with `this`,
// Dot & Bracket Notation, Updating, Deleting, and Array of Objects.

// 1. Create a student object with nested address and a method
let student = {
    name: "Amit Verma",
    age: 21,
    course: "HTML",
    temporaryNote: "Pending ID card",
    address: {
        city: "Pune",
        pincode: 411001
    },

    introduce() {
        console.log("Hi, I am " + this.name + " from " + this.address.city);
    }
};

// 2. Call object method
student.introduce();

// 3. Access properties using Dot and Bracket notation
console.log("Course (dot):", student.course);
let key = "age";
console.log("Age (bracket):", student[key]);

// 4. Update existing property and nested property
student.course = "JavaScript";
student.address.city = "Bengaluru";

// 5. Add a new property and delete an unnecessary one
student.grade = "A";
delete student.temporaryNote;

console.log("\nUpdated Student:", student);

// 6. Array of Objects: List of students
let classList = [
    { name: "Amit", marks: 85 },
    { name: "Priya", marks: 92 },
    { name: "Rahul", marks: 78 }
];

console.log("\n--- Class Marks ---");
for (let item of classList) {
    console.log(item.name + " scored " + item.marks);
}

