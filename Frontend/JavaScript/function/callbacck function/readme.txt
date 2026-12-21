Callback Functions
Definition
A callback function is a function passed as an argument to another function.
The receiving function can execute the callback when a particular operation or event occurs.
Callbacks are commonly used for event handling, asynchronous operations, and array processing.

Syntax
function mainFunction(callback) {
    // Perform an operation

    callback();
}

function callbackFunction() {
    // Callback code
}

mainFunction(callbackFunction);


Working
1. Create a callback function.
2. Pass that function as an argument to another function.
3. The receiving function accepts it through a parameter.
4. The receiving function executes it when required.
5. The callback performs its assigned task.

Types of Callback Functions
Type	                     Definition	                                Example
Synchronous Callback	    Executes immediately during the execution   arr.forEach(callback)
                            of the receiving function.	
Asynchronous Callback	    Executes later, after an asynchronous 	    setTimeout(callback, 1000)
                            operation or event.

Use in Development
- Handling button clicks and other browser events.
- Processing array elements.
- Executing code after a timer.
- Handling asynchronous operations.
- Performing actions after data is received.

Diagram

  Callback Function
         |
         v
   Passed as Argument
         |
         v
    Main Function
         |
         v
  Callback Invoked
         |
         v
    Callback Executes