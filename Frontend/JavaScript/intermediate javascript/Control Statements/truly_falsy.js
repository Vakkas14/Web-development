// SECTION 4: TRUTHY AND FALSY VALUES
let userName = ""; // Empty string is FALSY

// We don't need to write 'if (userName !== "")'. JS evaluates the string itself!
if (userName) {
    console.log(`Hello, ${userName}!`);
} else {
    console.log("Please enter a valid name."); // This runs because "" is falsy
}

let itemsInCart = 0; // 0 is FALSY
if (itemsInCart) {
    console.log("Proceed to checkout.");
} else {
    console.log("Your cart is empty."); // This runs because 0 is falsy
}