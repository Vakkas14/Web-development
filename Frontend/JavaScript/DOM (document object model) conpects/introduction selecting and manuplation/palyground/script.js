        // PART 1: SELECTING ELEMENTS
        // 1. getElementById: Grabs a single element by its unique ID
        const titleElement = document.getElementById("main-title");
        const themeButton = document.getElementById("theme-btn");
        const addItemButton = document.getElementById("add-item-btn");
        const listContainer = document.getElementById("item-list");

        // 2. querySelector: Grabs the FIRST element matching the CSS selector
        const paragraph = document.querySelector(".description");

        // 3. querySelectorAll: Grabs ALL elements matching the CSS selector
        // Returns a NodeList (similar to an array)
        const allListItems = document.querySelectorAll(".list-item");


        // PART 2: MANIPULATING CONTENT & INLINE STYLES
        // Change the text content safely
        titleElement.textContent = "Welcome to the DOM!";
        // Change inline CSS styles directly (background-color becomes backgroundColor)
        // Note: Using classList (shown below) is usually better practice than this!
        paragraph.style.color = "blue";
        paragraph.style.fontSize = "18px";


        // PART 3: ADVANCED MANIPULATION (Classes & Events)
        // A. Toggling Classes (The best way to handle styling)
        // We listen for a 'click' event on the theme button
        themeButton.addEventListener("click", function() {
            // 'document.body' is a shortcut to select the <body> tag
            // classList.toggle adds the class if it's missing, or removes it if it's present
            document.body.classList.toggle("dark-theme");
            
            // Let's also update the button text dynamically based on the theme
            if (document.body.classList.contains("dark-theme")) {
                themeButton.textContent = "Switch to Light Mode";
                paragraph.style.color = "lightblue"; // Updating our manual style from earlier
            } else {
                themeButton.textContent = "Switch to Dark Mode";
                paragraph.style.color = "blue";
            }
        });


        // B. Creating and Appending New HTML Elements dynamically
        addItemButton.addEventListener("click", function() {
            // 1. Create a brand new <li> element in the computer's memory (not on page yet)
            const newItem = document.createElement("li");
            
            // 2. Add text and a class to our new element
            newItem.textContent = "New Dynamic Item!";
            newItem.classList.add("list-item", "highlighted");
            
            // 3. Finally, 'append' (attach) it to the end of our existing <ul>
            listContainer.appendChild(newItem);
        });


        // C. Iterating over multiple selected elements
        // Let's add an exclamation point to all original list items
        allListItems.forEach(function(item) {
            item.textContent = item.textContent + "!";
        });
