The Theory: Playing Sounds and Switch Statements
1. Playing Sound on a Website
    ---> Adding audio to a webpage—like a "ding" when a task is completed, or a drum sound in a web game—can be done entirely in JavaScript without needing to write HTML <audio> tags.
    ---> JavaScript provides a built-in Audio object. You create a new instance of this object, give it the file path to your sound file (like an .mp3 or .wav), and tell it to play.

    The Golden Rule of Web Audio (Autoplay Policy):
        ---> Modern browsers (Chrome, Safari, Firefox) have strict rules to prevent annoying spam websites from blasting sound the second you load the page. 
        ---> A browser will block your audio from playing unless the user has interacted with the page first (e.g., they must click a button or press a keyboard key before any sound can trigger).

2. The switch Statement (A Deep Dive)
    When you have a single variable and you want to check it against many specific values, a long chain of if () { ... } else if () { ... } else if () { ... } becomes messy and hard to read. The switch statement is the elegant solution to this problem.

How it works:
    1.You pass a variable or expression into the switch(variable).
    2.JavaScript looks through a list of case clauses.
    3.It performs a strict equality check (===) against each case.
    4.If it finds a match, it executes the code under that case.
    5.The break keyword: This is critical. Once a match is found and the code runs, you must use the word break to tell JavaScript to exit the switch. If you forget it, the code will "fall through" and accidentally run the code for the next cases too!
    6.The default keyword: This acts exactly like an else statement. If none of the cases match, this runs.
