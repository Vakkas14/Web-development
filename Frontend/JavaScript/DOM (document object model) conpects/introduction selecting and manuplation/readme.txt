The Theory: Document Object Model (DOM)

1. Introduction to the DOM
    When a web browser loads an HTML document, it doesn't just read it as flat text. It reads the HTML and converts it into a living, 3D-like structure in the computer's memory. This structure is called the Document Object Model (DOM).
        ---> Think of the DOM as a family tree for your webpage.
        ---> The document is the root (the great-grandparent).
        ---> Inside the document is the <html> element.
        ---> Inside <html> are the <head> and <body> elements (children).
        ---> Inside the <body> might be an <h1> and a <ul> (siblings), and so on.
    JavaScript uses this DOM tree to bridge the gap between static HTML and dynamic behavior. The DOM allows JavaScript to read, change, add, or delete anything on the webpage dynamically.


2. Selecting HTML Elements through the DOM
    Before JavaScript can change an element, it has to find it in the DOM tree. This is called "querying" or "selecting."

Traditional Selectors
    These are older, slightly faster, but more rigid methods:
    ---> document.getElementById("my-id"): The most common and fastest way. Returns a single element because IDs must be unique in HTML.
    ---> document.getElementsByClassName("my-class"): Returns an HTMLCollection (an array-like list) of all elements sharing that class.
    ---> document.getElementsByTagName("p"): Returns a list of all <p> tags on the page.

Modern Selectors (The CSS Way)
    These are modern and highly flexible because they use standard CSS syntax (e.g., #id, .class, div > p):
        ---> document.querySelector(".my-class"): Returns the very first element that matches the CSS selector.
        ---> document.querySelectorAll(".my-class"): Returns a NodeList (array-like list) of every element that matches the selector. You can use standard array methods like forEach on this!

3. Manipulating & Changing Styles
    Once you have selected an element and stored it in a variable, you can manipulate it.

A. Changing Text and Content
    ---> textContent: Gets or sets the raw text inside an element. It ignores all HTML tags inside it. (Safest method).
    ---> innerHTML: Gets or sets the HTML inside an element. You can use this to inject brand-new HTML tags dynamically. (Powerful, but can be a security risk if you inject user-submitted data).

B. Changing Attributes
    Elements have attributes (like src on an image, or href on a link).
        ---> You can access them directly: myLink.href = "https://google.com";
        ---> Or use methods: element.setAttribute("disabled", "true");

C. Changing Styles dynamically
    You can inject inline CSS directly via JavaScript using the .style property.
        ---> Rule of thumb: CSS properties with hyphens (like background-color) are converted to camelCase in JavaScript (backgroundColor).
        ---> Example: element.style.backgroundColor = "blue";

D. The Best Way to Style: classList
    Directly editing .style is often messy. The professional way to change styles is to pre-write your CSS classes in a .css file, and then use JavaScript to simply add or remove those classes from elements using the classList API.
        ---> element.classList.add("dark-mode")
        ---> element.classList.remove("hidden")
        ---> element.classList.toggle("active") -> If it has the class, remove it. If it doesn't, add it. (Perfect for buttons!)