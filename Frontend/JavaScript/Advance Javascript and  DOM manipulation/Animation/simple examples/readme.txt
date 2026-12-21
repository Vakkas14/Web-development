The Theory: Adding Animation to Websites
    ----> When beginners want to animate a website, they often assume they need to write complex JavaScript mathematics to move an element pixel by pixel across the screen. While possible, that approach is terrible for performance.

    ----> The industry standard for web animation relies on a partnership: JavaScript acts as the director, and CSS acts as the animation engine. The browser’s CSS engine is hardware-accelerated (it uses your device's graphics card), making it incredibly smooth.

There are two primary ways to create animations using this CSS/JS partnership:
    1. CSS Transitions (State A to State B)
        Transitions are used for simple, one-way changes.

        How it works: You define a starting state (e.g., opacity: 0.5) and an ending state (e.g., opacity: 1). Then, you add a transition rule telling the browser: "If this property ever changes, don't snap instantly. Fade it smoothly over 1 second."

        The JS Role: JavaScript listens for an event (like a click) and simply adds or toggles a CSS class containing the new state. The CSS transition takes care of the smooth movement.

    2. CSS Keyframes (Complex Sequences)
        Transitions only go from A to B. What if you want an element to go from A to B, shrink at C, change color at D, and loop back to A? You use @keyframes.

        How it works: You define a timeline using percentages. 0% is the start, 50% is halfway, and 100% is the end. You attach this timeline to an element using the animation property.

        The JS Role: Just like transitions, JavaScript applies a class that contains this animation rule, immediately kicking off the sequence.

    3. Easing (The Secret to Natural Movement)
        In the real world, things don't start and stop at constant, robotic speeds. A car gradually accelerates and gradually brakes. CSS uses easing functions to mimic this:

        --> linear: Robotic, constant speed (good for continuously spinning loaders).

        --> ease-in: Starts slow, speeds up (like a rocket taking off).

        --> ease-out: Starts fast, slows down at the end (like a sliding door stopping).

        --> ease-in-out: Slow start, fast middle, slow end (feels the most natural for UI elements).

    