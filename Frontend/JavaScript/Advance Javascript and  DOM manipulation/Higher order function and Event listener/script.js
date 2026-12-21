// SECTION 1: HIGHER-ORDER FUNCTIONS & CALLBACKS
// 1. Let's create two standard, simple functions. These will be our "Callbacks".
function formatAsCurrency(number) {
    return `$${number.toFixed(2)}`;
}

function formatAsPercentage(number) {
    return `${(number * 100).toFixed(0)}%`;
}

// 2. Let's create the Higher-Order Function. 
// Notice the second parameter 'formatterFn'. It expects a function!
function processFinancialData(value, formatterFn) {
    console.log("Processing data in the background...");
    
    // We execute the callback function that was passed in, 
    // feeding it the 'value' we received.
    const result = formatterFn(value); 
    
    console.log("Final Output:", result);
}

// 3. Passing the functions as arguments (Notice: NO parentheses on the callbacks!)
processFinancialData(15.5, formatAsCurrency);   // Output: $15.50
processFinancialData(0.85, formatAsPercentage); // Output: 85%



// SECTION 2: ADDING EVENT LISTENERS TO BUTTONS
// Assume we have this HTML: <button id="submit-btn">Submit Order</button>

// Step 1: Select the element from the DOM
const submitButton = document.getElementById("submit-btn");

// Step 2: Define the Callback Function
// (What should happen when the click occurs?)
function handleFormSubmit() {
    console.log("Button was clicked! Submitting the form...");
    // We can also manipulate the DOM here!
    submitButton.textContent = "Processing...";
    submitButton.disabled = true;
}

// Step 3: Attach the Event Listener
// Argument 1: 'click' (The event we are listening for)
// Argument 2: handleFormSubmit (The callback function to execute later)
submitButton.addEventListener("click", handleFormSubmit);


// SECTION 3: ANONYMOUS CALLBACK FUNCTIONS
// If a callback function is short and only used once, you don't have to 
// name it and define it separately. You can write it directly inside the arguments!

// Assume we have: <button id="dark-mode-btn">Toggle Dark Mode</button>
const themeButton = document.getElementById("dark-mode-btn");

// We define an "anonymous" function right inside the event listener
themeButton.addEventListener("click", function() {
    // This code only runs when the themeButton is clicked
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
    console.log("Dark mode activated.");
});



// SECTION 4: THE EVENT OBJECT (Advanced Nuance)
// When an event happens, the browser automatically passes an "Event Object" 
// into your callback function. This object contains data about the interaction.

// Assume we have: <input type="text" id="search-box">
const searchBox = document.getElementById("search-box");

// We capture the event object by adding a parameter (usually named 'e' or 'event')
searchBox.addEventListener("keydown", function(event) {
    
    // We can check exactly which key the user pressed
    if (event.key === "Enter") {
        console.log("User pressed Enter! Initiating search...");
    } else {
        console.log(`User pressed the ${event.key} key.`);
    }
});