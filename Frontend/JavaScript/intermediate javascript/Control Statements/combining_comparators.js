// SECTION 2: COMBINING COMPARATORS (&& and ||)
let hasTicket = true;
let isVIP = false;
let isBanned = false;

// AND (&&) Example: Both must be true
if (hasTicket && !isBanned) {
    console.log("Access granted to the venue.");
}

// OR (||) Example: Only one needs to be true
if (isVIP || hasTicket) {
    console.log("You have a valid entry method.");
}

// Complex combination: Use parentheses to group logic (like math!)
// "You must NOT be banned, AND you must either have a ticket OR be a VIP"
if (!isBanned && (hasTicket || isVIP)) {
    console.log("Enjoy the show!");
}


// SECTION 3: STRICT EQUALITY VS LOOSE EQUALITY
let userInput = "10";
let targetNumber = 10;

// BAD PRACTICE: Loose equality (==) coerces the string "10" into the number 10
if (userInput == targetNumber) {
    console.log("Loose: They look the same to me!"); // This runs!
}

// GOOD PRACTICE: Strict equality (===) checks value AND type
if (userInput === targetNumber) {
    console.log("Strict: They are perfectly identical.");
} 
else {
    console.log("Strict: Different types. One is a string, one is a number."); // This runs!
}
