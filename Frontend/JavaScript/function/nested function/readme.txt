Nested Functions
Definition
A nested function is a function defined inside another function.
The outer function contains the inner function, and the inner function can access variables from its outer function through lexical scope.

Syntax
function outerFunction() {

    function innerFunction() {
        // Inner function body
    }

    innerFunction();
}

Working
1. Create an outer function.
2. Define another function inside the outer function.
3. The inner function can access variables declared in its outer function.
4. The inner function can be called from within the outer function.
5. The outer function can return the inner function to make it available outside.
Important Point: A function declared inside another function is generally not accessible directly from outside its containing function unless it is returned or otherwise exposed.

Use in Development
- Organizing related functions.
- Creating private helper functions.
- Implementing closures.
- Managing data that should not be directly accessible outside a function.
- Breaking complex operations into smaller tasks.

Diagram
       Outer Function
             |
             |
       Inner Function
             |
             |
       Inner Execution
             |
             v
       Return to Outer