// OPERATORS DEMO

// 1. Arithmetic Operators
let basePrice = 10;
let tax = 2;
console.log("Addition:", basePrice + tax);        // 12
console.log("Subtraction:", basePrice - tax);     // 8
console.log("Multiplication:", basePrice * tax);  // 20
console.log("Division:", basePrice / tax);        // 5
console.log("Modulus (Remainder):", 15 % 4);      // 3 (because 4 * 3 = 12, remainder is 3)
console.log("Exponentiation:", 2 ** 3);           // 8 (2 cubed: 2 * 2 * 2)

// Increment & Decrement
let counter = 10;
counter++; // counter becomes 11
counter--; // counter becomes 10 again


// 2. Assignment Operators
let budget = 100;
budget += 50; // Equivalent to: budget = budget + 50 -> 150
budget *= 2;  // Equivalent to: budget = budget * 2  -> 300
console.log("Compounded Budget:", budget);


// 3. Comparison Operators (The Gotchas!)
let stringNum = "5";
let realNum = 5;
// Loose Equality (==) performs implicit type conversion
console.log("Loose Equality:", stringNum == realNum);   // true (JS converts the string to a number)
// Strict Equality (===) checks BOTH value and data type
console.log("Strict Equality:", stringNum === realNum); // false (because string !== number)
console.log("Greater than:", 10 > 5);   // true
console.log("Less than or equal:", 5 <= 5); // true


// 4. Logical Operators
let hasCleanRecord = true;
let highCreditScore = false;
// AND (&&): Both conditions must be true
let approveLoan = hasCleanRecord && highCreditScore; 
console.log("Approve Loan (AND):", approveLoan); // false
// OR (||): At least one condition must be true
let giveSecondChance = hasCleanRecord || highCreditScore;
console.log("Give Second Chance (OR):", giveSecondChance); // true
// NOT (!): Flips the boolean state
console.log("Inverted Record Status:", !hasCleanRecord); // false