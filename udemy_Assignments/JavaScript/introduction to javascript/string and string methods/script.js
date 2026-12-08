// SECTION 1: STRING BASICS (Creation, Length, Retrieval)
const simpleString = "JavaScript";
// 1. Finding Length
// Notice .length is a PROPERTY, not a method, so it doesn't use parentheses ()
console.log("String Length:", simpleString.length); // Output: 10
// 2. Retrieving Characters
console.log("Character at index 0:", simpleString[0]); // Output: "J"
// Modern .at() method allows negative indexes to grab from the end
console.log("Last character using .at():", simpleString.at(-1)); // Output: "t"
console.log("Second to last character:", simpleString.at(-2));    // Output: "i"


// SECTION 2: CONCATENATION (Combining Strings)
const firstName = "Tony";
const lastName = "Stark";
// The Old Way: Using '+' operator
const oldWay = "Hello, " + firstName + " " + lastName + ".";
// The Modern Way: Template Literals (Backticks) - cleaner, evaluates variables dynamically
const modernWay = `Hello, ${firstName} ${lastName}. 2 + 2 equals ${2 + 2}.`;
console.log(modernWay);



// SECTION 3: EXTRACTING PARTS (Slicing & Substring)
// Indexes:      0 1 2 3 4 5 6 7 8 9 10 11
const message = "Open-Source";
// slice(start, end) -> Extracts from start up to, but NOT including, end
console.log("Sliced (0 to 4):", message.slice(0, 4));   // Output: "Open"
console.log("Sliced from index 5 to end:", message.slice(5)); // Output: "Source"
// slice with negative parameters counts backwards from the end
console.log("Sliced with negative indexing:", message.slice(-6, -1)); // Output: "Sourc"
// substring(start, end) -> Similar, but does not accept negative indexes properly
console.log("Substring match:", message.substring(0, 4)); // Output: "Open"



// SECTION 4: ALTERING & TRANSFORMING
const dirtyEmail = "   User@Example.Com   ";
// Method Chaining: You can execute multiple methods sequentially from left to right
const cleanEmail = dirtyEmail.trim().toLowerCase();
console.log("Cleaned Email:", cleanEmail); // Output: "user@example.com"
// Note: The original 'dirtyEmail' remains unchanged because strings are immutable!
// Replacing values
const continuousText = "Cats are cool. I love cats.";
// replace() only replaces the FIRST match it finds
console.log("Using replace():", continuousText.replace("cats", "dogs")); 
// replaceAll() targets every single instance (case-sensitive)
console.log("Using replaceAll():", continuousText.replaceAll("cats", "dogs"));



// SECTION 5: SEARCHING & CHECKING
const filename = "invoice_2026_draft.pdf";
// includes() returns boolean
console.log("Contains '2026'?:", filename.includes("2026")); // Output: true
// startsWith() and endsWith()
console.log("Is it a PDF?:", filename.endsWith(".pdf")); // Output: true
console.log("Starts with 'doc'?:", filename.startsWith("doc")); // Output: false
// indexOf() returns index position or -1 if not found
console.log("Where is the first underscore?:", filename.indexOf("_")); // Output: 7
console.log("Position of non-existent word:", filename.indexOf("hello")); // Output: -1



// SECTION 6: CONVERTING STRINGS TO ARRAYS
const csvData = "apple,banana,cherry,date";
// split() breaks down a string into an array based on a delimiter
const fruitsArray = csvData.split(","); 
console.log("Resulting Array:", fruitsArray); // Output: [ 'apple', 'banana', 'cherry', 'date' ]
// Fun trick: split("") with an empty string turns every letter into its own array item
const word = "Hello";
console.log("Split by letter:", word.split("")); // Output: [ 'H', 'e', 'l', 'l', 'o' ]