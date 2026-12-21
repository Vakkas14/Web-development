// Topic 7: Arrays of Objects
// An array of objects stores multiple structured records in a single list.

let students = [
    { name: "Amit", age: 21, marks: 85 },
    { name: "Priya", age: 22, marks: 90 },
    { name: "Rahul", age: 20, marks: 78 }
];

// Accessing individual objects and their properties
console.log("First student:", students[0].name);
console.log("Second student age:", students[1].age);
console.log("Third student marks:", students[2].marks);

// Looping through all students
for (let student of students) {
    console.log(student.name + " scored " + student.marks);
}
