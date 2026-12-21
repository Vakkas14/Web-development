// VANILLA JS vs JQUERY COMPARISON

// --- THE VANILLA WAY (The Hand Saw) ---
// If we want to change the text of ALL 3 buttons using Vanilla JS:
// 1. We have to grab all the buttons
const allButtons = document.querySelectorAll(".action-btn");
// 2. We have to write a loop to touch every single one individually
for (let i = 0; i < allButtons.length; i++) {
    allButtons[i].textContent = "Don't Click Me";
}

// --- THE JQUERY WAY (The Power Drill) ---
// We can do that exact same task in ONE line of code.
// The '$' is the jQuery selector. It grabs ALL matches by default!
$(".action-btn").text("Don't Click Me");



// CHECKING IF JQUERY IS LOADED

// When your script runs, it's good practice to make sure the HTML is fully ready.
// This is a classic jQuery method: "Hey document, when you are 'ready', run this callback function."
$(document).ready(function() {
    
    // We select the h1 and change its CSS color property to red.
    $("h1").css("color", "red");
    
    console.log("jQuery is loaded and ready to go!");
});