Array: Fundamentals
Fundamentals: (
•	Creating arrays
•	Accessing elements
•	Modifying elements
•	Array indexing
•	Array length
•	Nested arrays
•	Multidimensional arrays
)


1. Creating Arrays
Definition
An array is a special type of JavaScript object used to store multiple values in a single variable.
An array can store different types of data, such as numbers, strings, Booleans, objects, and even other arrays.

Syntax
Method 1: Using Array Literal (Recommended)
let fruits = ["Apple", "Mango", "Banana"];
Method 2: Using Array Constructor
let numbers = new Array(10, 20, 30);

Working
1.	Declare a variable using let or const.
2.	Use square brackets [] to create an array.
3.	Add elements separated by commas.
4.	JavaScript stores the elements in an ordered collection.
5.	Each element gets an index starting from 0.
Text Diagram
       fruits
          |
          v
  +---------+---------+---------+
  |  Apple  |  Mango  |  Banana |
  +---------+---------+---------+
       0         1         2
          Array Index
Use in Development
•	Storing lists of products.
•	Managing student records.
•	Storing user information.
•	Maintaining shopping cart items.
•	Working with API response data.


2. Accessing Array Elements
Definition
Accessing array elements means retrieving a particular value from an array using its index.
JavaScript uses square bracket notation [] to access array elements.

Syntax
arrayName[index];

Working
1.	Create an array.
2.	Identify the index of the element you want.
3.	Use the array name followed by square brackets.
4.	JavaScript returns the value stored at that index.

Use in Development
•	Retrieving a particular product.
•	Displaying a specific student record.
•	Accessing selected items.
•	Reading data from an array.
Text Diagram
       fruits
          |
          v
  +---------+---------+---------+
  |  Apple  |  Mango  |  Banana |
  +---------+---------+---------+
       0         1         2
                 |
                 v
          fruits[1]
                 |
                 v
              Mango

3. Modifying Array Elements
Definition
Modifying array elements means changing the existing value of an element by assigning a new value to its index.

Syntax
arrayName[index] = newValue;

Working
1.	Create an array.
2.	Identify the index of the element you want to change.
3.	Use the assignment operator = to assign a new value.
4.	JavaScript replaces the existing value at that index.

Use in Development
•	Updating product prices.
•	Changing student marks.
•	Updating user information.
•	Modifying application data.

4. Array Indexing
Definition
Array indexing is the method of identifying the position of each element in an array.
JavaScript arrays use zero-based indexing, which means the first element starts at index 0.

Important Points
Index	Position	Example
0	First element	fruits[0]
1	Second element	fruits[1]
2	Third element	fruits[2]
3	Fourth element	fruits[3]
-1	Last element using at()	fruits.at(-1)

•	The first element always has index 0.
•	The last element has index array.length - 1.
•	Accessing a nonexistent index generally returns undefined.
•	Negative indexes are supported by methods such as at(), but not ordinary bracket access.

Text Diagram
 Array: ["Apple", "Mango", "Banana", "Orange"]

 Index:      0       1        2         3
             |       |        |         |
             v       v        v         v
 Element:  Apple   Mango   Banana    Orange

Use in Development
•	Accessing specific array elements.
•	Updating values at particular positions.
•	Searching and processing array data.
•	Working with lists and collections.

5. Array Length
Definition
The length property returns the number of elements in an array, more precisely, one greater than the highest array index.
It is commonly used to determine the size of an array.

Syntax
arrayName.length;

Working
1.	Create an array.
2.	Access its length property.
3.	JavaScript returns the array's length.
4.	The length can also be assigned a smaller value to truncate an array or a larger value to increase its length and create empty slots.

Use in Development
•	Finding the number of products in a cart.
•	Controlling loop iterations.
•	Checking whether an array is empty.
•	Validating the number of elements.

6. Nested Arrays
Definition
A nested array is an array that contains one or more arrays as its elements.
In simple words, an array is placed inside another array.

Syntax
let arrayName = [
    [value1, value2],
    [value3, value4]
];


Working
1.	Create an outer array.
2.	Place separate arrays inside it.
3.	Each inner array becomes an element of the outer array.
4.	Access an inner array using the outer index.
5.	Access its individual elements using another index.

Text Diagram
             Main Array
                  |
          +-------+-------+
          |               |
          v               v
      Inner Array 1   Inner Array 2
          |               |
       +--+--+          +--+--+
       |     |          |     |
       v     v          v     v
      10    20          30    40

    Index:  0             1

Use in Development
•	Storing student marks by subject.
•	Managing product categories.
•	Representing grouped information.
•	Storing rows of tabular data.


7. Multidimensional Arrays
Definition
A multidimensional array is an array that contains other arrays, creating multiple levels of data organization.
A two-dimensional array is commonly used to represent data in rows and columns.
JavaScript does not have a separate built-in multidimensional array type; multidimensional arrays are created using nested arrays.

Syntax
let arrayName = [
    [value1, value2],
    [value3, value4]
];

Working
1.	Create an outer array.
2.	Add inner arrays to represent rows.
3.	Each inner array contains values representing columns.
4.	Use multiple indexes to access a specific value.
5.	The first index identifies the row, and the second identifies the column.

Text Diagram
          2D Array (Rows and Columns)

                Columns
              0       1
           +-------+-------+
       0   |  10   |  20   |
Rows       +-------+-------+
       1   |  30   |  40   |
           +-------+-------+

       Access: array[1][0]

       Row = 1
       Column = 0

       Result = 30

Use in Development
•	Creating game boards.
•	Representing tables and matrices.
•	Storing seating arrangements.
•	Managing spreadsheet-like data.
•	Working with image pixel data.
