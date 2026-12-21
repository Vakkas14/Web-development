what is jQuery?
    ---> jQuery is a lightweight, "write less, do more", JavaScript library.
    The purpose of jQuery is to make it much easier to use JavaScript on your website.
    ---> jQuery takes a lot of common tasks that require many lines of JavaScript code to accomplish, and wraps them into methods that you can call with a single line of code.
    ---> jQuery also simplifies a lot of the complicated things from JavaScript, like AJAX calls and DOM manipulation.

The jQuery library contains the following features:
    --> HTML/DOM manipulation
    --> CSS manipulation
    --> HTML event methods
    --> Effects and animations
    --> AJAX
    --> Utilities
Tip: In addition, jQuery has plugins for almost any task out there.

Will jQuery work in all browsers?
    The jQuery team knows all about cross-browser issues, and they have written this knowledge into the jQuery library. jQuery will run exactly the same in all major browsers.


1. What is jQuery? (The Power Tool):
    Imagine you are building a wooden cabinet. Vanilla JavaScript (the plain, built-in JavaScript we've been writing) is like using a hand saw and a manual screwdriver. 
    It gets the job done, and it's important to know how to use them, but it takes a lot of time and sweat.
2. jQuery is a power drill.
    ----> It is a JavaScript library—which is just a fancy way of saying "a giant file of pre-written JavaScript code that someone else wrote to make your life easier." 
        Its entire motto is "Write less, do more."
    ----> Remember how painful it was to select multiple buttons and add event listeners to all of them? You had to use querySelectorAll, write a for loop, and attach the listener to every single index. 
        With jQuery, you can select every button and attach a listener in one single line of code. It handles the hidden loops for you.

Select Element
    Vanilla JavaScript (The Hand Saw) ---->document.querySelector("h1") 
    jQuery (The Power Drill) ----->$("h1")
Change Text
    Vanilla JavaScript (The Hand Saw) ---->element.textContent = "Hello"
    jQuery (The Power Drill) -------->$("h1").text("Hello")
Change Style
    Vanilla JavaScript (The Hand Saw) ---->element.style.color = "red"
    jQuery (The Power Drill) -------->$("h1").css("color", "red")