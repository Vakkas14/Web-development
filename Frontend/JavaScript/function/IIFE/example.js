/*
The counter example creates a small object with private state:
- The IIFE runs immediately and sets count to 0.
- It returns two methods: increment() and getValue().
- counter.increment() increases count and prints it.
- counter.getValue() returns the current value.
- count stays private, so trying to access count directly outside the IIFE causes a ReferenceError.
After the two calls to increment(), the value is 2.
*/

const counter = (() => {
  let count = 0; // Private variable

  return {
    increment() {
      count++;
      console.log(count);
    },
    getValue() {
      return count;
    }
  };
})();

// The IIFE runs immediately and returns the counter methods.
counter.increment(); // 1
counter.increment(); // 2
console.log(counter.getValue()); // 2

console.log(count); // ReferenceError: count is private