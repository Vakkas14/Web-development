// searching elements in an array methods: indexOf, lastIndexOf, includes, find, findIndex
let arr = [10, 20, 30, 40, 50, 20];

// indexOf method: returns the first index at which a given element can be found in the array, or -1 if it is not present
let index = arr.indexOf(20);
console.log(index); // Output: 1

// LastIndexof method: returns the last index at which a given element can be found in the array, or -1 if it is not present
let LastIndex = arr.lastIndexOf(20);
console.log(LastIndex); // Output: 5

// includes method: determines whether an array includes a certain value among its entries, returning true or false as appropriate
let isIncluded = arr.includes(30);
console.log(isIncluded); // Output: true

// find method: returns the value of the first element in the array that satisfies the provided testing function
let foundElement = arr.find(function(element) {
    return element === 30;
});
console.log(foundElement); // Output: 30

// findIndex method: returns the index of the first element in the array that satisfies the provided testing function, or -1 if it is not present
let foundIndex = arr.findIndex(function(element) {
    return element === 30;
});
console.log(foundIndex); // Output: 2 