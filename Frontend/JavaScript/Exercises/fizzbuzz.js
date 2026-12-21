// FizzBuzz Challenge (Section 15 - Intermediate JavaScript)
function fizzBuzz(limit = 100) {
  const output = [];
  for (let count = 1; count <= limit; count++) {
    if (count % 15 === 0) {
      output.push("FizzBuzz");
    } else if (count % 3 === 0) {
      output.push("Fizz");
    } else if (count % 5 === 0) {
      output.push("Buzz");
    } else {
      output.push(count);
    }
  }
  return output;
}

if (typeof module !== "undefined") {
  module.exports = { fizzBuzz };
}

if (typeof require !== "undefined" && require.main === module) {
  console.log(fizzBuzz(20).join(", "));
}
