# Example: Student Profile & Marks Manager

## Problem Statement

We want to store and manage a student's profile (including their nested address, a greeting method, and a temporary note), update their course and city, remove the temporary note, and display marks for a list of students in a class.

---

## Solution Approach

1. **Object Literal & Nested Object:** Store `name`, `age`, `course`, `temporaryNote`, and a nested `address` object inside `student`.
2. **Object Method & `this`:** Add an `introduce()` method that uses `this.name` and `this.address.city`.
3. **Dot & Bracket Notation:** Read `student.course` with dot notation and `student[key]` with bracket notation.
4. **Update, Add & Delete:** Update `course` and `address.city`, add `grade`, and remove `temporaryNote` using `delete`.
5. **Array of Objects:** Store multiple student records in `classList` and loop through them with `for...of`.

---

## Complete Code

Source file: [`examples/studentManagementSystem.js`](./examples/studentManagementSystem.js)

```javascript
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
```

---

## Step-by-Step Explanation

1. `student.introduce()` runs the method inside `student` and uses `this` to print `"Amit Verma"` and `"Pune"`.
2. `student.course` reads `"HTML"` directly, while `student[key]` uses the variable `key = "age"` to read `21`.
3. `student.course = "JavaScript"` and `student.address.city = "Bengaluru"` update both a top-level property and a nested property.
4. `student.grade = "A"` adds a new property, and `delete student.temporaryNote` removes `temporaryNote`.
5. `for (let item of classList)` loops through the array of student objects and prints each student's name and marks.

---

## Expected Output

Running `node examples/studentManagementSystem.js` produces:

```text
Hi, I am Amit Verma from Pune
Course (dot): HTML
Age (bracket): 21

Updated Student: {
  name: 'Amit Verma',
  age: 21,
  course: 'JavaScript',
  address: { city: 'Bengaluru', pincode: 411001 },
  introduce: [Function: introduce],
  grade: 'A'
}

--- Class Marks ---
Amit scored 85
Priya scored 92
Rahul scored 78
```
