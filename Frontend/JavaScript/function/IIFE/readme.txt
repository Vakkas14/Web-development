14. IIFE (Immediately Invoked Function Expression)
Definition
IIFE stands for Immediately Invoked Function Expression.
It is a function expression that is defined and executed immediately after it is created.
It is commonly used to create a separate scope for variables and avoid unwanted global variables.

Syntax
Using a Regular Function:
(function() {
    // Function body
})();


Using an Arrow Function:
(() => {
    // Function body
})();


Working
1. Create a function expression.
2. Wrap the function expression inside parentheses.
3. Add another pair of parentheses () immediately after it.
4. JavaScript executes the function immediately.
5. Its local variables remain inside the function scope.

Important Points
- IIFE executes immediately after creation.
- It does not require a separate function call.
- Variables declared inside it are scoped to the function.
- It helps avoid polluting the global scope.
- It can receive arguments and return values.

Use in Development
- Creating isolated scopes.
- Preventing global variable conflicts.
- Initializing application settings.
- Running setup code immediately.
- Organizing code that needs to execute only once.

Diagram
  Create Function Expression
             |
             v
     Wrap in Parentheses
             |
             v
       Add Invocation ()
             |
             v
      Execute Immediately
             |
             v
        Function Ends