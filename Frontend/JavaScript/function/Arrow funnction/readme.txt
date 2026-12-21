8. Arrow Functions
Definition
An arrow function is a shorter way of writing a function in JavaScript. It was introduced in ECMAScript 2015 (ES6).
It uses the arrow symbol => instead of the function keyword.

Syntax
With Multiple Statements:
const functionName = (parameters) => {
    // Function body
};


With a Single Expression:
const functionName = (a, b) => a + b;


Working
1. Create a variable to store the function.
2. Write parameters inside parentheses.
3. Use the => symbol.
4. Write the function body.
5. Invoke the function using its variable name.

Types of Arrow Functions
Type	                                        Syntax
No Parameters	                      "const greet = () => console.log(""Hello"");"
One Parameter	                       const square = n => n * n;
Multiple Parameters	                   const add = (a, b) => a + b;
Multiple Statements	                   const add = (a, b) => { let sum = a + b; return sum; };
Returning an Object	                  "const getUser = () => ({ name: ""John"", age: 25 });"

Important Points
- Arrow functions have shorter syntax.
- They do not have their own this; they use this from the surrounding lexical scope.
- They do not have their own arguments object.
- They cannot be used as constructors with new.
- A single expression can be returned without writing return.

Use in Development
- Writing callback functions.
- Handling button click events.
- Processing array elements using map(), filter(), and forEach().
- Working with Promises.
- Writing shorter and cleaner functions.