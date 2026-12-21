# Theory: JavaScript Object Fundamentals

## 1. Definitions & Core Concepts

### What is an Object?
An **object** in JavaScript is a non-primitive data structure used to store collections of related data and functionality together in a single structure using **key–value pairs**.

```js
let person = {
    name: "Rahul",
    age: 25,
    city: "Mumbai"
};
```

Here, `person` is an object containing three properties: `name`, `age`, and `city`.

---

### 1.1 Object Literals
**Definition:** An object literal is a way to create an object directly using curly braces `{}`. Inside the curly braces, properties are written as `key: value` pairs separated by commas.

**Syntax:**
```js
let student = {
    name: "Amit",
    age: 21,
    course: "JavaScript"
};
```

**How it works:**
- `student` is the variable holding the reference to the object.
- `{ }` defines the object literal.
- `name`, `age`, and `course` are **property names (keys)**.
- `"Amit"`, `21`, and `"JavaScript"` are **property values**.

---

### 1.2 Object Properties
**Definition:** Object properties are the variables or data values stored inside an object. Each property consists of a key and a value.

**Supported Value Types:**
An object property can store any valid JavaScript value:
```js
let user = {
    name: "Priya",             // String
    age: 22,                   // Number
    isActive: true,            // Boolean
    skills: ["HTML", "JS"],    // Array
    address: {                 // Nested Object
        city: "Pune"
    },
    salary: null               // Null
};
```

---

### 1.3 Object Methods & `this`
**Definition:** An object method is a function stored as a property inside an object. A property stores data, whereas a method performs an action.

**Classic Syntax:**
```js
let person = {
    name: "Rahul",
    greet: function () {
        console.log("Hello, welcome!");
    }
};
```

**Modern ES6 Shorthand Syntax:**
```js
let person = {
    name: "Rahul",
    greet() {
        console.log("Hello, welcome!");
    }
};
```

**Using `this` Inside a Method:**
The `this` keyword refers to the object that a method is called on (in standard method-call syntax `obj.method()`).
```js
let person = {
    name: "Rahul",
    age: 25,
    introduce() {
        console.log("My name is " + this.name);
        console.log("My age is " + this.age);
    }
};
person.introduce();
```

---

### 1.4 Accessing Object Properties
JavaScript provides two ways to retrieve values stored inside an object:

1. **Dot Notation (`objectName.propertyName`):** Clean and concise for known, valid identifier keys.
   ```js
   console.log(student.name);
   ```
2. **Bracket Notation (`objectName["propertyName"]`):** Required when the key is stored in a variable (dynamic access) or contains spaces/special characters.
   ```js
   let key = "name";
   console.log(student[key]);
   console.log(course["course duration"]);
   ```

| Feature | Dot Notation (`obj.name`) | Bracket Notation (`obj["name"]`) |
| :--- | :--- | :--- |
| **Syntax** | `obj.name` | `obj["name"]` |
| **Property Name** | Written directly | Written as string or variable |
| **Dynamic Property Name** | Not supported directly | Supported (`obj[key]`) |
| **Spaces in Property Names** | Not supported | Supported (`obj["first name"]`) |
| **Variable as Key** | Not supported directly | Supported |

---

### 1.5 Updating & Deleting Properties
- **Updating / Adding:** Assign a value using dot or bracket notation. If the key exists, its value is updated; if it does not exist, a new property is created.
  ```js
  student.course = "JavaScript";
  student["age"] = 22;
  ```
- **Deleting:** The `delete` operator removes a property completely from an object.
  ```js
  delete student.city;
  ```

---

### 1.6 Nested Objects
**Definition:** A nested object is an object stored as a property inside another object. It helps organize related details into logical sub-groups.

```js
let student = {
    name: "Rahul",
    age: 22,
    address: {
        city: "Pune",
        state: "Maharashtra",
        pincode: 411001
    }
};

console.log(student.address.city); // "Pune"
```

---

### 1.7 Arrays of Objects
**Definition:** An array of objects is an array where every element is an object. It is the standard pattern for storing multiple records of the same entity type.

```js
let students = [
    { name: "Amit", age: 21, marks: 85 },
    { name: "Priya", age: 22, marks: 90 },
    { name: "Rahul", age: 20, marks: 78 }
];

console.log(students[0].name); // "Amit"
```

---

## 2. Architecture & Workflow Explanation

```text
  [ Object Literal Creation ]
     let obj = { key: value, method() {} }
                 │
                 ▼
  [ Heap Memory Allocation ]
     Stores key -> value mappings & function references
                 │
        ┌────────┴────────┐
        ▼                 ▼
  [ Read Access ]    [ Mutation ]
  obj.key            obj.key = newVal
  obj[dynamicKey]    delete obj.oldKey
        │
        ▼
  [ Method Execution ]
  obj.method() -> `this` binds to `obj` -> reads/updates `this.key`
```

1. **Initialization:** An object literal creates an instance in heap memory and binds the variable to its reference.
2. **Property Resolution:** Accessing `obj.a.b` resolves `a` on `obj`, then `b` on the nested object. Using optional chaining (`obj.a?.b`) prevents runtime `TypeError` if `a` is missing.
3. **Collection Processing:** Arrays of objects combine array iteration (`filter`, `find`, `for...of`) with object property access to query and transform records.

---

## 3. Notes for Beginners

- **Use `const` for object declarations when you don't plan to reassign the variable:** `const user = { name: "Amit" };` still allows updating `user.name = "Rahul"`, while protecting `user` from being accidentally overwritten with `user = 123`.
- **Don't confuse `obj.key` with `obj[key]`:** `obj.key` always looks for the literal property named `"key"`. `obj[key]` evaluates the variable `key` first and uses its string value as the property name.
- **Avoid arrow functions for object methods that need `this`:** Arrow functions do not have their own `this` binding; use standard method shorthand `greet() {}` instead.
- **Guard against `null` and `undefined`:** Before reading `student.address.city`, check that `student.address` exists or use optional chaining (`student.address?.city`).
