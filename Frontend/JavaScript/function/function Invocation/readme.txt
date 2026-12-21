Function Invocation
Definition
Function invocation means executing or calling a function.
A function does not execute its body merely because it has been declared. It must be invoked unless something else invokes it, such as a callback mechanism.

Syntax
functionName();

For a function with arguments:
functionName(argument1, argument2);

Working
1.	Define a function.
2.	Write the function name.
3.	Add parentheses ().
4.	Pass arguments inside the parentheses if required.
5.	JavaScript executes the function body.
6.	The function may return a result.

Diagram
Function Definition
        |
        v
   Function Call
        |
        v
  Function Execution
        |
        v
  Return / Output

Types of Function Invocation

Type	                            Definition	                                Syntax
Regular Invocation	        Calls a function directly using its name.	    greet();
Method Invocation	        Calls a function that belongs to an object.	    user.display();
Constructor Invocation	    Calls a function using the new keyword to 
                            create an object.	                            new Person();
Indirect Invocation	        Invokes a function using call(), apply(), 
                            or bind().	                                    greet.call(obj);
Immediate Invocation	    Defines and executes a function immediately.	(function() {})();

Use in Development
•	Execute calculations when needed.
•	Trigger operations after button clicks.
•	Call functions after receiving user input.
•	Execute reusable business logic.
•	Control when a particular task should run.
