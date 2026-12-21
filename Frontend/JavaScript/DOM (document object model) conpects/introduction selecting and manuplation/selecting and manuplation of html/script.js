
// SECTION 1: SELECTING ELEMENTS

// 1. Selecting by ID
// Grabs the single <h1> element and stores it in a variable
const titleElement = document.getElementById("main-title");

// 2. Selecting the FIRST match using querySelector
// Grabs the first element with the class "card"
const firstCard = document.querySelector(".card");

// 3. Selecting ALL matches using querySelectorAll
// Grabs every <p> tag with the class "description" and returns a NodeList (like an array)
const allDescriptions = document.querySelectorAll(".description");



// SECTION 2: MANIPULATING CONTENT

// Changing the text inside the <h1>
titleElement.textContent = "The DOM has been Manipulated!";

// Changing the HTML inside the first card (injecting a strong tag)
firstCard.innerHTML = "<p class='description'><strong>Modified</strong> by JavaScript.</p>";



// SECTION 3: MANIPULATING STYLES DIRECTLY
// We access the 'style' object on the element.
// Notice 'backgroundColor' is camelCase, unlike 'background-color' in CSS.
titleElement.style.color = "blue";
titleElement.style.backgroundColor = "lightgray";
titleElement.style.padding = "20px";
titleElement.style.borderRadius = "8px"; // Notice camelCase here too



// SECTION 4: MANAGING CSS CLASSES (The Best Practice)
// Instead of changing inline styles one by one, it is much cleaner to 
// toggle CSS classes on and off.
// Let's assume we have this CSS in our stylesheet:
// .highlight { border: 2px solid red; background: yellow; }

// Add a class
firstCard.classList.add("highlight");

// Remove a class
// firstCard.classList.remove("highlight");

// Toggle a class (If it's there, remove it. If it's not, add it).
// This is incredibly useful for things like dark mode switches!
firstCard.classList.toggle("highlight"); 


// SECTION 5: LOOPING OVER MULTIPLE ELEMENTS
// querySelectorAll returns a NodeList. We can use a loop or .forEach() 
// to apply changes to every matched element at once.

allDescriptions.forEach(function(paragraph) {
    // This will turn the text of every description paragraph green
    paragraph.style.color = "green";
});