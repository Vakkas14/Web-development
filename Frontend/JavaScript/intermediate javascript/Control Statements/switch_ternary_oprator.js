// SECTION 5: THE TERNARY OPERATOR (Shorthand if/else)
// Perfect for assigning a variable based on a simple condition.

// Syntax: condition ? valueIfTrue : valueIfFalse;
let userScore = 85;

// The long way:
let result;
if (userScore >= 50) {
    result = "Pass";
} else {
    result = "Fail";
}

// The Ternary way (Clean and concise):
let modernResult = userScore >= 50 ? "Pass" : "Fail";
console.log(`Your exam result is: ${modernResult}`); 


// SECTION 6: THE SWITCH STATEMENT 
// Best used when you are comparing a single variable against many possible exact values.

let orderStatus = "shipped";

switch (orderStatus) {
  case "pending":
    console.log("Your order has been received and is waiting for confirmation.");
    break;
  case "processing":
    console.log("Your order is being prepared.");
    break;
  case "shipped":
    console.log("Your order is on the way. You will receive it soon.");
    break;
  case "delivered":
    console.log("Your order has been delivered successfully.");
    break;
  case "cancelled":
    console.log("Your order has been cancelled.");
    break;
  default:
    console.log("Invalid order status. Please contact customer support.");
}