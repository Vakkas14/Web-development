// Access and Modify elements in an array

// accessing elements in an array
let fruits = ["Apple", "Banana", "Mango", "Orange"];
console.log(fruits[0]); // Output: "Apple"
// Modifying elements in an array
fruits[1] = "Grapes";       
console.log(fruits); // Output: ["Apple", "Grapes", "Mango", "Orange"]

// accessing and modifying elements in a nested array
let nestedArray = [[1, 2], [3, 4], [5, 6]];
console.log(nestedArray[1][0]);
// Modifying elements in a nested array
nestedArray[2][1] = 7;
console.log(nestedArray); // Output: [[1, 2], [3, 4], [5, 7]]