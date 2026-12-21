// Topic 5: Updating, Adding & Deleting Object Properties
// Existing properties can be updated, new ones added, and old ones removed with `delete`.

let student = {
    name: "Amit",
    age: 21,
    course: "HTML",
    city: "Pune"
};

// 1. Update existing properties
student.course = "JavaScript";
student["age"] = 22;

// 2. Add a new property
student.grade = "A";

// 3. Delete a property
delete student.city;

console.log(student);
