13. Rest Parameters
Definition
Rest parameters allow a function to accept any number of arguments and collect them into a single array.
The rest parameter uses three dots ... before the parameter name.

Syntax
function functionName(...parameters) {
    // Function body
}


Working
1. Define a function with a rest parameter.
2. Use three dots ... before the parameter name.
3. Pass any number of arguments when calling the function.
4. JavaScript collects all remaining arguments into an array.
5. Use array methods or loop through the collected values.

Important Points
- Rest parameters collect multiple arguments into an array.
- A function can have only one rest parameter.
- The rest parameter must be the last parameter in the function definition.
- Rest parameters are different from the arguments object.

Use in Development
- Calculating totals from multiple values.
- Creating flexible utility functions.
- Handling multiple product prices.
- Building reusable mathematical functions.
- Accepting a variable number of inputs.