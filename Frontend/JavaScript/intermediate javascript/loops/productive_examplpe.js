// FOR, WHILE, and DO-WHILE Loops
// Real-life example: Processing an online store's customer orders

const orders = [
  { orderId: "ORD-101", customer: "Aarav", status: "pending", total: 1299 },
  { orderId: "ORD-102", customer: "Priya", status: "shipped", total: 2499 },
  { orderId: "ORD-103", customer: "Rahul", status: "pending", total: 899 },
  { orderId: "ORD-104", customer: "Neha",  status: "delivered", total: 1799 }
];

// 1. FOR LOOP
// Use when you know how many items need to be processed.
// Example: Display every order in the admin dashboard.
console.log("---- All Orders ----");

for (let index = 0; index < orders.length; index++) {
  console.log(
    `${orders[index].orderId} | ${orders[index].customer} | ${orders[index].status}`
  );
}

// 2. WHILE LOOP
// Use when a task must continue until a condition becomes false.
// Example: Find and process pending orders one by one.
let currentIndex = 0;

console.log("---- Pending Orders ----");

while (currentIndex < orders.length) {
  if (orders[currentIndex].status === "pending") {
    orders[currentIndex].status = "processing";

    console.log(
      `${orders[currentIndex].orderId} is now being prepared for ${orders[currentIndex].customer}.`
    );
  }

  currentIndex++;
}

// 3. DO-WHILE LOOP
// Use when the task must run at least once.
// Example: Try to connect to a payment service, up to 3 times.
let attempts = 0;
let paymentConnected = false;

do {
  attempts++;

  // Simulating a successful connection on the second attempt
  if (attempts === 2) {
    paymentConnected = true;
  }

  console.log(`Connecting to payment service... Attempt ${attempts}`);
} while (!paymentConnected && attempts < 3);

if (paymentConnected) {
  console.log("Payment service connected successfully.");
} else {
  console.log("Could not connect to the payment service. Try again later.");
}
