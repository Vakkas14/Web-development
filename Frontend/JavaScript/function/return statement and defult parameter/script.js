// This function takes two parameters and returns their sum
function addNumbers(a, b) {
    return a + b;
}

let result = addNumbers(10, 20);

console.log(result);

function greet(name = "Guest") {
    console.log("Welcome " + name);
}

greet("John");
greet();
greet(undefined);
greet(null);

// this function that takes default parameters and returns a greeting message
function greet(name = "Guest") {
    console.log("Welcome " + name);
}

greet("John");
greet();
greet(undefined);
greet(null);