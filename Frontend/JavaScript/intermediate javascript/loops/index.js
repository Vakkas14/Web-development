// SECTION 1: THE FOR LOOP
// Syntax: for (initialization; condition; iteration)
console.log("--- FOR LOOP ---");
for (let i = 1; i <= 5; i++) {
    console.log(`Iteration number: ${i}`);
}
// Note: 'i' only exists inside the loop. Trying to console.log(i) down here will cause an error!


// SECTION 2: THE WHILE LOOP
console.log("--- WHILE LOOP ---");
let batteryLevel = 3;
// Checks the condition BEFORE running the block
while (batteryLevel > 0) {
    console.log(`Battery at ${batteryLevel}%. Device is running.`);
    batteryLevel--; // Crucial: We must decrement, otherwise this runs forever!
}
console.log("Device powered down.");


// SECTION 3: THE DO...WHILE LOOP
console.log("--- DO...WHILE LOOP ---");
let userIsAuthenticated = false;

// Runs the block FIRST, then checks the condition
do {
    // This will print exactly once, even though userIsAuthenticated is false
    console.log("Showing login screen..."); 
} while (userIsAuthenticated === true);
