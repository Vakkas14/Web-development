1. Selecting Elements with jQuery
    In vanilla JavaScript, you must choose between querySelector (for one element) and querySelectorAll (for multiple). jQuery unifies this with a single selector function: $().
        ---> It uses standard CSS selector syntax (e.g., "h1", ".class", "#id"). 
        ---> It inherently selects all elements that match the criteria. You do not need to write loops to apply changes to multiple elements; jQuery handles the iteration in the background.

2. Manipulating Styles with jQuery
    There are two primary ways to manipulate the visual appearance of an element using jQuery:
        -----> .css(): Used to directly apply inline styles. You can pass a single property and value, or an object containing multiple properties. Note that CSS properties can be written in camelCase (e.g., backgroundColor) or in quotes with standard CSS formatting (e.g., "background-color").
        -----> .addClass(), .removeClass(), .toggleClass(): The industry best practice is to keep styles in your CSS file. Instead of using .css(), you define a class in your stylesheet and use these jQuery methods to add or remove that class on the fly.

3. Manipulating Text with jQuery
    jQuery provides two methods to interact with the text inside an element, mirroring standard JavaScript properties:
        ----> .text(): The equivalent of textContent. It safely updates the raw text inside an element. Any HTML tags passed into this method will be treated as literal text and rendered as strings on the screen.
        -----> .html(): The equivalent of innerHTML. It reads or updates the HTML tags nested inside the selected element.

4. Manipulating Attributes with jQuery
    Attributes (like href in links, src in images, or type in inputs) are managed using the .attr() method.
        ---> Passing one argument reads the current value of that attribute.
        ---> Passing two arguments updates the attribute to a new value.

