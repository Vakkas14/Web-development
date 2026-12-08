The Theory: Variables and Data Types
In JavaScript, 
variables are containers used to store data, and data types define what kind of data those containers hold. 
Think of a variable as a labeled box and the data type as the specific shape or format of the object you put inside it.

1. Variables: var, let, and const
Historically, JavaScript only used var. Modern JavaScript (ES6+) introduced let and const to fix scoping issues and make code more predictable.
    -var: The old way. It is function-scoped and can be re-declared and updated. It also undergoes hoisting (moved to the top of its scope before code execution), which often leads to subtle bugs. Avoid using it in modern code.
    -let: The modern choice for variables that will change. It is block-scoped (lives only inside the {} where it's defined).
    -const: Short for "constant". Use this for variables that should not change. It is also block-scoped. Note: While you cannot reassign a const variable, if it holds an object or an array, you can still modify the properties inside that object/array.

2. Data Types
JavaScript is a dynamically typed language. This means you don't have to declare what kind of data a variable will hold; JavaScript figures it out automatically at runtime. 
Data types are split into two main categories:
    A. Primitive Data Types (Passed by Value, Immutable)
    B. Non-Primitive/Reference Data Types (Passed by Reference, Mutable)

A. Primitive Data Types (Passed by Value, Immutable)
    -Number: Handles both integers and decimals (e.g., 42, 3.14). It also includes special values like Infinity and NaN (Not a Number).
    -String: Textual data enclosed in single quotes ('...'), double quotes ("..."), or backticks (`...`).
    -Boolean: Represents logical entities: true or false.
    -Undefined: A variable that has been declared but has not yet been assigned a value automatically gets the value undefined.
    -Null: An intentional absence of any object value. It is explicitly assigned by the developer (let user = null;).
    -Symbol: A unique and immutable primitive value, mostly used as unique object keys.
    -BigInt: Used for integers larger than the standard Number limit can safely handle.

B. Non-Primitive/Reference Data Types (Passed by Reference, Mutable)
    -Object: A collection of key-value pairs used to store complex data structures.
    -Array: A special type of object used to store ordered lists of data.
    -Function: In JavaScript, functions are "first-class citizens" and are actually objects under the hood.
    