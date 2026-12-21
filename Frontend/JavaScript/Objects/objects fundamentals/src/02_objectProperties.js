// Topic 2: Object Properties
// Properties are variables stored inside an object as key-value pairs.
// A property can hold any data type: string, number, boolean, array, object, or null.

let user = {
    name: "Priya",              // String
    age: 22,                    // Number
    isActive: true,             // Boolean
    skills: ["HTML", "JS"],     // Array
    address: {                  // Nested Object
        city: "Pune"
    },
    salary: null                // Null
};

console.log("Name:", user.name);
console.log("Skills:", user.skills);
console.log("City:", user.address.city);
console.log("Active:", user.isActive);
