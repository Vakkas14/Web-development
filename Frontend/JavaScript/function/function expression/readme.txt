Function Expression
Definition
A function expression is a way of creating a function and assigning it to a variable.
Unlike a function declaration, a function expression does not have to be named. It can be anonymous or named.

Syntax
const functionName = function(parameters) {
    // Function body
};

Working
1.	Create a variable using let or const.
2.	Assign a function to that variable.
3.	Define parameters if required.
4.	Write the operations inside the function body.
5.	Call the function using the variable name.

Important Point: A function expression assigned to a const or let variable cannot be called before its initialization.

Use in Development
•	Assigning functions dynamically.
•	Passing functions as arguments to other functions.
•	Creating callback functions.
•	Implementing event handling.
•	Defining functions that are used only in a particular section of code.
