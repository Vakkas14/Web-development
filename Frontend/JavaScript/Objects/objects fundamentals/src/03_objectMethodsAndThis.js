// Topic 3: Object Methods & `this`
// An object method is a function stored inside an object.
// `this` refers to the object that the method is called on.

// --- 1. Classic Method Syntax ---
let person1 = {
    name: "Rahul",
    greet: function () {
        console.log("Hello, welcome!");
    }
};

person1.greet();

// --- 2. Modern Shorthand Syntax + `this` ---
let person2 = {
    name: "Rahul",
    age: 25,

    introduce() {
        console.log("My name is " + this.name);
        console.log("My age is " + this.age);
    }
};

person2.introduce();
