// 99 Bottles of Beer Challenge (Section 15 - Intermediate JavaScript)
function beer() {
  let count = 99;
  const lines = [];

  while (count > 0) {
    const word = count === 1 ? "bottle" : "bottles";
    const nextCount = count - 1;
    const nextWord = nextCount === 1 ? "bottle" : "bottles";
    const nextLabel = nextCount === 0 ? "no more" : String(nextCount);

    lines.push(
      `${count} ${word} of beer on the wall, ${count} ${word} of beer.`,
      `Take one down and pass it around, ${nextLabel} ${nextWord} of beer on the wall.`
    );
    count--;
  }

  lines.push(
    "No more bottles of beer on the wall, no more bottles of beer.",
    "Go to the store and buy some more, 99 bottles of beer on the wall."
  );

  return lines;
}

if (typeof module !== "undefined") {
  module.exports = { beer };
}

// Run sample when executed directly
if (typeof require !== "undefined" && require.main === module) {
  console.log(beer().slice(0, 4).join("\n"));
  console.log("...");
  console.log(beer().slice(-2).join("\n"));
}
