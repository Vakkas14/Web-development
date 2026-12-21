9. Anonymous Functions
Definition
An anonymous function is a function that does not have its own name.
It is commonly used when a function is needed temporarily, especially when passing a function as an argument or assigning it to a variable.

Syntax
function() {
    // Function body
}

An anonymous function expression can be assigned to a variable:
const greet = function() {
    console.log("Hello");
};


Working
1. Create a function without specifying a function name.
2. Assign it to a variable or pass it directly as an argument.
3. Use the variable or the receiving function to execute it.
Important Point: An anonymous function expression cannot be called by a function name because it does not have one. It can still be invoked through a variable holding the function.

Use in Development
- Writing callback functions.
- Handling events.
- Executing temporary operations.
- Working with array methods.
- Creating functions that do not need to be reused by name.

