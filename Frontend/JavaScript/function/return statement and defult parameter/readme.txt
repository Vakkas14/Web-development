Return Statement
Definition
The return statement is used to send a value from a function back to the place where the function was called.
It also terminates the execution of that function immediately.

Syntax
function functionName() {
    return value;
}

Working
1.	Define a function.
2.	Perform the required operation.
3.	Use the return statement to send the result.
4.	The function stops executing at the return statement.
5.	The returned value can be stored in a variable or used in another expression.

Important Points:
•	A function without an explicit return statement returns undefined.
•	A function can return numbers, strings, Booleans, arrays, objects, and other values.
•	Statements written after an executed return statement in the same function are not executed.

Use in Development
•	Return calculated results.
•	Retrieve data from functions.
•	Return validation results such as true or false.
•	Process user information.
•	Pass results from one function to another.

Diagram
    Function Call
         |
         v
  Function Execution
         |
         v
   Perform Operation
         |
         v
   Return Statement
         |
         v
    Return Value
         |
         v
   Calling Location


Default Parameters
Definition
Default parameters allow you to assign default values to function parameters.

When an argument is not provided, or its value is explicitly undefined, JavaScript uses the default value.

Syntax
function functionName(parameter = defaultValue) {
    // Function body
}

Working
1. Define a function parameter with a default value.
2. Call the function with an argument.
3. If a value is provided, JavaScript uses that value.
4. If the argument is missing or undefined, JavaScript uses the default value.
5. If null, 0, false, or an empty string is passed, that value is used instead of the default.

Use in Development
- Set default user roles.
- Provide default product quantities.
- Set default page numbers in pagination.
- Configure optional function inputs.
- Avoid additional checks for missing arguments.