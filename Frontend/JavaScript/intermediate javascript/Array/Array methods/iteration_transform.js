// iteration and transformation methods: forEach(), map(), filter(), reduce()

let arr = [10, 20, 30 , 40, 50];

// forEach() method: executes a provided function once for each array element
arr.forEach(function(element, index) {
    console.log(`Element at index ${index} is ${element}`);
});

// map() method: creates a new array populated with the results of calling a provided function on every element in the calling array
let mappedArr = arr.map(function(element) {
    return element * 2;
});
console.log(mappedArr); // Output: [20, 40, 60, 80, 100]    

// filter() method: creates a new array with all elements that pass the test implemented by the provided function
let filteredArr = arr.filter(function(element) {
    return element > 30;
});
console.log(filteredArr); // Output: [40, 50]   

// reduce() method: executes a reducer function on each element of the array, resulting in a single output value
let reducedValue = arr.reduce(function(accumulator, element) {
    return accumulator + element;
}, 0);
console.log(reducedValue); // Output: 150
