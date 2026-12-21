The Theory: Website Animation with jQuery
    While CSS transitions are the modern standard for simple state changes (like hovering over a button), jQuery provides a robust suite of built-in animation methods that make complex DOM choreography incredibly easy to write. 
    jQuery handles the complicated math and timing required to smoothly alter an element's dimensions, opacity, and positioning over time.

1. Basic Display Effects (hide, show, toggle)
    At their core, these methods manipulate the CSS display property.
        --> .hide(): Instantly changes an element to display: none;.
        --> .show(): Restores the element to its original display state (e.g., block, inline).
        --> .toggle(): Flips between hidden and shown.
        --> Animation aspect: If you pass a duration (in milliseconds or as a string like "slow" or "fast") into these methods, jQuery animates the element's width, height, and opacity simultaneously to make it shrink and disappear.

2. Fading Effects
    Fading methods exclusively manipulate the element's CSS opacity property over time.
        --> .fadeOut(): Smoothly lowers opacity to 0, then automatically applies display: none at the very end so the element doesn't take up empty space on the page.
        --> .fadeIn(): Removes display: none, then smoothly increases opacity to 1.
        --> .fadeToggle(): Alternates between fading in and fading out.
        --> .fadeTo(duration, opacity): Fades to a specific partial opacity (between 0 and 1) without changing the display property.

3. Sliding Effects
    Sliding methods are ideal for dropdown menus or accordions. They manipulate the height of an element.
        --> .slideUp(): Animates the height down to 0, then applies display: none. (Think of closing a roller blind).
        --> .slideDown(): Removes display: none, then animates the height back to its original size. (Think of pulling the blind down).
        --> .slideToggle(): Alternates between sliding up and down.

4. Custom Animations (.animate())
    If the pre-built methods aren't enough, .animate() allows you to create custom animations by defining a target set of CSS properties.
        --> Limitation: You can only animate CSS properties that have numeric values (e.g., width, margin, opacity, font-size). You cannot animate non-numeric properties like background-color or display using base jQuery.
        --> You pass a JavaScript object containing the target CSS properties, followed by the duration.

5. Chaining and Callbacks
    --> Chaining: You can string multiple jQuery methods together on a single selector (e.g., $("h1").slideUp().slideDown().animate(...)). jQuery places these in a queue and executes them in perfect sequential order.
    --> Callbacks: Every animation method accepts a callback function as its final argument. This function executes exactly when the animation finishes, allowing you to trigger subsequent code safely.