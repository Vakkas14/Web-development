The Theory: Higher-Order Functions and Event Listeners
    ---> To truly understand how we make buttons interactive in JavaScript, we first have to understand a superpower that JavaScript possesses: First-Class Functions.
    ---> In JavaScript, a function is not just a rigid block of code; it is treated exactly like any other value (like a string or a number). You can assign a function to a variable, and crucially, you can pass a function as an argument into another function.

1. Higher-Order Functions and Callbacks
    A Higher-Order Function (HOF) is simply a function that does at least one of two things:
        1.It takes one or more functions as arguments.
        2.It returns a new function as its output.

    The function that gets passed into the Higher-Order Function is known as a Callback Function.
        ----> The Analogy: Imagine you are a manager (the Higher-Order Function). You have a task to complete (e.g., format a report). You don't do the formatting yourself; instead, you hire a specialist (the Callback Function) and tell them, "I will provide the data, and I want you to format it and call me back when you're done."

2. Event Listeners (The Ultimate Higher-Order Function)
    Webpages are highly interactive. Users click buttons, type in fields, and scroll. We need JavaScript to "listen" for these actions and run code in response. We do this using the addEventListener() method.
        ---> addEventListener is actually a built-in Higher-Order Function!
        It takes two arguments:
        ---> The Event Type: A string specifying what to listen for (e.g., 'click', 'keydown').
        ---> The Callback Function: The function you want the browser to execute only when the event happens.

The Golden Rule of Event Listeners:
    When you pass a callback function to an event listener, you do not use parentheses () after the function name.
        1. Correct: button.addEventListener('click', blastOff)---->You are giving the browser the instructions to run later.
        2. Incorrect: button.addEventListener('click', blastOff())----->The parentheses execute the function immediately as the page loads, instead of waiting for the click.

Event Type
    click
What triggers it?    
    User clicks an element with a mouse or trackpad.
Common Use Case	
    Submitting forms, opening menus, toggling themes.

Event Type
    keydown
What triggers it?    
    User presses any key on their keyboard.
Common Use Case	
    Keyboard navigation, video game controls, search bars.

Event Type
    mouseenter
What triggers it?    
    The mouse cursor hovers over an element.
Common Use Case	
    Showing tooltips, highlighting interactive cards.

Event Type
    input
What triggers it?    
    The value of an input field changes (e.g., typing).
Common Use Case	
    Live search filtering, password strength meters.

