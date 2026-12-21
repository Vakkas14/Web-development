The Theory: Loops and the Fibonacci Sequence
    1.In programming, one of our golden rules is DRY: Don't Repeat Yourself. If you need to print 100 user profiles, you shouldn't write console.log() 100 times. Instead, you write it once inside a loop.
    2.Loops automate repetitive tasks. JavaScript gives us three primary ways to loop, each suited for a different scenario.

1. The for Loop (The Predictable Path)
    Use a for loop when you know exactly how many times you need to run the code. 
    It keeps all of its control settings in one clean line, divided into three parts:
        A.Initialization: Creating a starting variable (usually let i = 0).
        B.Condition: The rule that must be true for the loop to keep running.
        C.Iteration: What happens after each cycle (usually i++ to count up).

2. The while Loop (The Unknown Journey)
    Use a while loop when you don't know how many times the loop will run, but you know it must stop when a specific condition changes.

    --> Analogy: "Keep drawing cards from the deck while your total score is under 21."
    --> Warning: If the condition never becomes false, you create an "infinite loop" that will crash your browser.

3. The do...while Loop (Shoot First, Ask Later)
    This is almost identical to the while loop, with one crucial difference: it executes the code block before it checks the condition. 
    This guarantees that your code will run at least once, even if the condition is technically false from the start.

Coding Exercise 7: The Fibonacci Sequence
    The Fibonacci sequence is a famous mathematical pattern where every number is the sum of the two numbers that came before it.
    It starts with 0 and 1.
    --> 0 + 1 = 1;
    --> 1 + 1 = 2;
    --> 1 + 2 = 3;
    --> 2 + 3 = 5;
    --> Sequence: [0, 1, 1, 2, 3, 5, 8, 13...]
        
    --> Generating this sequence is a classic programming challenge because it requires a loop to constantly look back at the previous data it just created to calculate the next step.
