// Higher-order functions are functions that can take other functions as arguments or return functions as their result. In JavaScript, many built-in array methods like `map`, `filter`, and `reduce` are examples of higher-order functions.
let numbers = [1, 2, 3, 4, 5];
// map() is a higher-order function
// because it accepts another function as an argument.
let squares = numbers.map(function(num) {
    return num * num;
});
console.log(squares);

// higher-order function that returns another function
function multiplier(num) {
    return function(value) {
        return value * num;
    };
}

const double = multiplier(2);

console.log(double(5));
