// Quick verification script for all 7 Udemy JavaScript Coding Exercises
const assert = require("assert");

// 1. Variable Swap
function swapVariables(a, b) {
  var temp = a;
  a = b;
  b = temp;
  return { a, b };
}

// 2. Life in Weeks
function lifeInWeeks(age) {
  var remainingYears = 90 - age;
  var days = remainingYears * 365;
  var weeks = remainingYears * 52;
  var months = remainingYears * 12;
  return "You have " + days + " days, " + weeks + " weeks, and " + months + " months left.";
}

// 3. BMI Calculator (basic)
function bmiCalculator(weight, height) {
  return Math.round(weight / (height * height));
}

// 4. BMI Calculator Advanced (IF/ELSE)
function bmiCalculatorAdvanced(weight, height) {
  var bmi = Math.round(weight / (height * height));
  if (bmi < 18.5) {
    return "Your BMI is " + bmi + ", so you are underweight.";
  } else if (bmi <= 24.9) {
    return "Your BMI is " + bmi + ", so you have a normal weight.";
  } else {
    return "Your BMI is " + bmi + ", so you are overweight.";
  }
}

// 5. Leap Year
function isLeap(year) {
  if (year % 4 === 0) {
    if (year % 100 === 0) {
      return year % 400 === 0 ? "Leap year." : "Not leap year.";
    }
    return "Leap year.";
  }
  return "Not leap year.";
}

// 6. Who's Buying Lunch
function whosPaying(names) {
  var idx = Math.floor(Math.random() * names.length);
  return names[idx] + " is going to buy lunch today!";
}

// 7. Fibonacci Generator
function fibonacciGenerator(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  var output = [0, 1];
  for (var i = 2; i < n; i++) {
    output.push(output[i - 1] + output[i - 2]);
  }
  return output;
}

// Assertions matching Udemy test cases
assert.deepStrictEqual(swapVariables("3", "8"), { a: "8", b: "3" });
assert.strictEqual(lifeInWeeks(51), "You have 14235 days, 2028 weeks, and 468 months left.");
assert.strictEqual(lifeInWeeks(28), "You have 22630 days, 3224 weeks, and 744 months left.");
assert.strictEqual(bmiCalculator(60, 2), 15);
assert.strictEqual(bmiCalculator(65, 1.8), 20);
assert.strictEqual(bmiCalculatorAdvanced(60, 2), "Your BMI is 15, so you are underweight.");
assert.strictEqual(bmiCalculatorAdvanced(80, 2), "Your BMI is 20, so you have a normal weight.");
assert.strictEqual(bmiCalculatorAdvanced(100, 2), "Your BMI is 25, so you are overweight.");
assert.strictEqual(isLeap(1948), "Leap year.");
assert.strictEqual(isLeap(1998), "Not leap year.");
assert.strictEqual(isLeap(2020), "Leap year.");
assert.strictEqual(isLeap(2400), "Leap year.");
assert.strictEqual(isLeap(1900), "Not leap year.");
const sampleNames = ["Angela", "Ben", "Jenny", "Michael", "Chloe"];
const pick = whosPaying(sampleNames);
assert.ok(sampleNames.some((name) => pick === `${name} is going to buy lunch today!`));
assert.deepStrictEqual(fibonacciGenerator(1), [0]);
assert.deepStrictEqual(fibonacciGenerator(2), [0, 1]);
assert.deepStrictEqual(
  fibonacciGenerator(15),
  [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377]
);

console.log("All 7 Udemy JavaScript coding exercises passed!");
