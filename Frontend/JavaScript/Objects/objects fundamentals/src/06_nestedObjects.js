// Topic 6: Nested Objects
// A nested object is an object stored as a property inside another object.

let student = {
    name: "Rahul",
    age: 22,
    address: {
        city: "Pune",
        state: "Maharashtra",
        pincode: 411001
    }
};

console.log("Student Name:", student.name);
console.log("City:", student.address.city);
console.log("State:", student.address.state);
console.log("Pincode:", student.address.pincode);
