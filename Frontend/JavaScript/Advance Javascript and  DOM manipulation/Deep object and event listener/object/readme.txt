1. A Deeper Understanding of Objects
    Up until now, you may have viewed an object as just a dictionary or a list of key-value pairs (like name: "Alice", age: 25). While true, that is only half the story.

In JavaScript, objects are meant to model real-world entities. Real-world entities have two things:
    1.State (Properties): What the entity is or has (e.g., color, size, name, health points).
    2.Behavior (Methods): What the entity can do (e.g., run, jump, calculate a discount, fetch data).

When you put a function inside an object, it is called a Method. This keeps your code incredibly organized. Instead of having loose functions floating around your file, a User object owns its login() method, and a ShoppingCart object owns its calculateTotal() method.

2. Dot Notation and the this Keyword
    --> Dot notation (.) is the primary way you look inside an object to read a property or trigger a method. 
    --> Think of the dot as the word "apostrophe-s". car.engine translates to "the car's engine".

    --> When a method runs, it often needs to access the other properties inside its own object. 
    --> To do this, it uses the this keyword. this acts as a mirror. 
    --> If the car object triggers the start() method, this looks at the car object and says, "I am talking about myself."

3. The True Nature of Callbacks
    ---> Why do we need callbacks? Because JavaScript cannot predict the future.
    When you write code that says, "When the user clicks a button, do X," JavaScript doesn't stop the whole program to wait for the click. If it did, your entire browser would freeze.

    ---> Instead, JavaScript uses a Callback. You package up a set of instructions (a function) and hand it to the browser. You are essentially saying: "Hey Browser, keep doing your thing, but keep an eye on this button. If a click happens, here is the instruction manual. Call me back and execute these instructions."

