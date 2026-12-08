// PART 1: DECLARING VARIABLES (var vs let vs const)
// 1. Using 'let' (Can be reassigned, Block-scoped)
let age = 25;
age = 26; // Perfectly fine! We are updating the value.
console.log("Updated Age:", age); 

// 2. Using 'const' (Cannot be reassigned, Block-scoped)
const birthYear = 2000;
// birthYear = 2001; // Uncaught TypeError: Assignment to constant variable.

// Crucial Const Nuance: Modifying vs Reassigning
const userProfile = { name: "Alice" };
userProfile.name = "Bob"; // Works! We are changing a property *inside* the object.
// userProfile = { name: "Charlie" }; // Error! We cannot reassign the variable itself.

// 3. Using 'var' (Legacy - Avoid this)
var legacyVar = "I have global/function scope";
var legacyVar = "I can even be re-declared without an error!"; // Dangerous in large apps
// ------------------------------------------------------------------------------------------------

// PART 2: PRIMITIVE DATA TYPES
// 1. Number
let integerNum = 100;
let decimalNum = 99.99;
let invalidCalculation = "Hello" / 2; // Results in NaN (Not a Number)
console.log("Type of NaN:", typeof invalidCalculation); // Fun JS fact: typeof NaN is "number"
// 2. String
let singleQuote = 'Hello';
let doubleQuote = "World";
// Template Literals (Backticks) allow embedding variables and multi-line text
let greeting = `${singleQuote}, ${doubleQuote}! Your score is ${integerNum}.`; 
// 3. Boolean
let isJavaScriptFun = true;
let isTired = false;
// 4. Undefined (Declared, but no value assigned yet)
let hiddenTreasure;
console.log("Undefined Variable:", hiddenTreasure); // Output: undefined
// 5. Null (Explicitly setting a variable to be empty)
let currentSymptom = null; 
console.log("Type of null:", typeof currentSymptom); // Output: "object" (This is a famous, historic bug in JS!)
// 6. BigInt (Append 'n' to the end of a large integer)
let massiveNumber = 9007199254740991n; 
// 7. Symbol (Guaranteed to be completely unique)
let sym1 = Symbol("id");
let sym2 = Symbol("id");
console.log("Are symbols equal?", sym1 === sym2); // Output: false
// -------------------------------------------------------------------------------------------------------------

// PART 3: NON-PRIMITIVE DATA TYPES (Objects & Arrays)
// 1. Object (Key-value pairs)
let smartphone = {
    brand: "Apple",
    model: "iPhone 15",
    storageGB: 128,
    is5GEnabled: true
};
// Accessing object properties
console.log("Phone Brand:", smartphone.brand); // Dot notation
console.log("Storage:", smartphone["storageGB"]); // Bracket notation

// 2. Array (Ordered lists, zero-indexed)
let luckyNumbers = [7, 13, 21, 42];
console.log("First lucky number:", luckyNumbers[0]); // Arrays start at index 0

// Arrays can hold multiple data types at once (though usually not recommended)
let mixedArray = ["Text", 42, true, null]; 
// -------------------------------------------------------------------------------

// PART 4: DYNAMIC TYPING DEMONSTRATION
let dynamicVar = "I am a string";
console.log(typeof dynamicVar); // Output: "string"

dynamicVar = 12345; // JavaScript dynamically updates the type on the fly
console.log(typeof dynamicVar); // Output: "number"