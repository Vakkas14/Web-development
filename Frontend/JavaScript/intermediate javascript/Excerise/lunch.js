let namesArray = ["Angela", "Ben", "Jenny", "Michael", "Chloe"];

function whosBuyingLunch(names) {
    // Generate a random index based on the length of the names array
    let randomIndex = Math.floor(Math.random() * names.length);
    // Select the name at the random index
    let selectedName = names[randomIndex];
    // Return the formatted string
    return `${selectedName} is going to buy lunch today!`;
}
console.log(whosBuyingLunch(namesArray));

/* 

Who's Buying Lunch? Code Challenge
You are going to write a function which will select a random name from a list of names. 
The person selected will have to pay for everybody's food bill.

Important: The output should e returned from the function and you do not need alert, prompt or console.log. The output should match the example output exactly, including capitalisation and punctuation.

Example Input
["Angela", "Ben", "Jenny", "Michael", "Chloe"]
Example Output
Michael is going to buy lunch today!

*/