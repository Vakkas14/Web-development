// 1. Select the button and style it for its "normal" state
const btn = document.querySelector("button");

btn.style.backgroundColor = "green";
btn.style.color = "white";
btn.style.fontSize = "20px";
btn.style.padding = "10px 20px";
btn.style.border = "none";
btn.style.borderRadius = "5px";
btn.style.cursor = "pointer";

// 2. Define the function
// MOdifying the add function to delete the list items when the button is clicked  
function Addingitem() {
    // Optional: Change background to red when clicked
    btn.style.backgroundColor = "red"; 
    
    // Create the new list item
    const newitem = document.createElement("li");
    newitem.textContent = "New Item";
    
    // Add the class "list" so it matches your existing CSS/styling
    newitem.classList.add("list");
    
    // Append it to the list
    document.querySelector("ul").appendChild(newitem);
}

const delbtn = document.querySelector("#delete-last");
delbtn.style.backgroundColor = "green";
delbtn.style.color = "white";
delbtn.style.fontSize = "20px";
delbtn.style.padding = "10px 20px";
delbtn.style.border = "none";
delbtn.style.borderRadius = "5px";
delbtn.style.cursor = "pointer";

const deleteLastBtn = document.querySelector("#delete-last");
deleteLastBtn.addEventListener("click", function() {
    const allItems = document.querySelectorAll("li");
    if (allItems.length > 0) {
        // Remove the very last item in the list
        allItems[allItems.length - 1].remove();
    } else {
        alert("Nothing left to delete!");
    }
});
// 3. THE KEY FIX: Link the button to the function
btn.addEventListener("click", Addingitem);