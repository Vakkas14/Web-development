12. Higher-Order Functions
Definition
A higher-order function (HOF) is a function that does at least one of the following:
1.	Accepts another function as an argument.
2.	Returns another function as its result.
Higher-order functions are widely used in functional programming.

Syntax
Accepting a Function as an Argument:
function higherOrderFunction(callback) {
    callback();
}
Returning a Function:
function higherOrderFunction() {
    return function() {
        // Function body
    };
}

Working
1.	Create a function that accepts another function or returns a function.
2.	Pass a callback function or return a new function.
3.	The higher-order function executes or provides the returned function.
4.	The function performs the required task.

Use in Development
•	Filtering product lists.
•	Searching records.
•	Sorting application data.
•	Transforming API response data.
•	Calculating totals from shopping cart items.
•	Reusing common operations through function composition.

Common Built-in Higher-Order Functions
forEach()
- Executes a callback for each array element.
- Syntax: arr.forEach(callback)

map()
- Creates a new array by transforming each element.
- Syntax: arr.map(callback)

filter()
- Creates a new array containing elements that satisfy a condition.
- Syntax: arr.filter(callback)

reduce()
- Combines array elements into a single accumulated result.
- Syntax: arr.reduce(callback, initialValue)

find()
- Returns the first element that satisfies a condition.
- Syntax: arr.find(callback)

some()
- Checks whether at least one element satisfies a condition.
- Syntax: arr.some(callback)

every()
- Checks whether all elements satisfy a condition.
- Syntax: arr.every(callback)

sort()
- Sorts array elements using an optional comparison function.
- Syntax: arr.sort(callback)