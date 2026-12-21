// array methods for extracting and modifying: slice, splice, concat.
let arr = [10, 20, 30, 40, 50];

// slice method: returns a shallow copy of a portion of an array into a new array object
let slicedArr = arr.slice(1, 4);
console.log(slicedArr); // Output: [20, 30, 40]

let splicedArr = arr.splice(1, 4);
console.log(splicedArr); // Output: [20, 30, 40]
console.log(arr); // Output: [10, 50]

// concat method: used to merge two or more arrays
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let concatenatedArr = arr1.concat(arr2);
console.log(concatenatedArr); // Output: [1, 2, 3, 4, 5, 6]
