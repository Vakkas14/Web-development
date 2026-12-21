useful jquery syntax
    $("#taskInput")        // Select element by ID
    $(".task")             // Select elements by class
    $("button").on(...)    // Add event listener
    $(".task").addClass()  // Add CSS class
    $(".task").hide()      // Hide element
    $(".task").slideDown() // Animate element

2. Minification:
    Minification reduces file size by removing spaces, line breaks, comments, and shortening variable names. It makes websites load faster in production.

A. Readable development code:
function calculateTotal(price, quantity) {
  const total = price * quantity;
  return total;
}

console.log(calculateTotal(500, 2));

B. Minified version:
function calculateTotal(t,o){return t*o}console.log(calculateTotal(500,2));
---> Both do exactly the same thing. The first is for developers; the second is optimized for browsers.

---> You can see minification in the jQuery CDN link:
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
The .min.js means it is the minified production version of jQuery.

---> In real projects, developers commonly use tools such as Vite, Webpack, or Parcel. When creating a production build, these tools automatically minify JavaScript and CSS.

