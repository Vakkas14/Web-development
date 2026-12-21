// ==========================================
// SECTION 4: EXERCISE 7 - FIBONACCI GENERATOR
// ==========================================

function generateFibonacci(n) {
    // Edge case 1: If the user asks for 0 items or negative items
    if (n <= 0) return [];
    
    // Edge case 2: If the user asks for exactly 1 item
    if (n === 1) return [0];

    // The standard starting point for our sequence
    let output = [0, 1];

    // We already have 2 items, so we only need to loop (n - 2) times.
    // We start our counter 'i' at 2 (the third position in the array).
    for (let i = 2; i < n; i++) {
        
        // Grab the previous two numbers in the array
        let lastNumber = output[output.length - 1];      // or output[i - 1]
        let secondLastNumber = output[output.length - 2];  // or output[i - 2]
        
        // Add them together
        let nextNumber = lastNumber + secondLastNumber;
        
        // Push the new number to the end of our array
        output.push(nextNumber);
    }
    
    return output;
}

console.log("--- FIBONACCI RESULTS ---");
console.log("Sequence of 5:", generateFibonacci(5));   // Output: [0, 1, 1, 2, 3]
console.log("Sequence of 10:", generateFibonacci(10)); // Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]