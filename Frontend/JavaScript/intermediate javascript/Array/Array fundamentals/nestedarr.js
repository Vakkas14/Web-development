//  Nested Arrays
let nestedArray = [[],[],[],["Laptop", "Mobile"],["Apple", "Banana"],["Spoon", "Fork"],["Red", "Blue"]];
nestedArray[0] = [1, 2, 3];
nestedArray[1] = ["a", "b", "c"];
nestedArray[2] = [true, false, true];
console.log(nestedArray); // Output: [[1, 2, 3], ["a", "b", "c"], [true, false, true], [], [], [], []]

console.log(nestedArray[3][0]); // Output: "Laptop"
console.log(nestedArray[4][1]); // Output: "Banana"

console.log(nestedArray[6][1]); // Output: "Blue"

// updating elements in a nested array
nestedArray[3][1] = "Tablet";
console.log(nestedArray[3][1]); // Output: "Tablet"

// deleting elements in a nested array
delete nestedArray[4][0];

// negative indexing in a nested array
console.log(nestedArray[-1][-1]); // Output: "Blue"

let nestedArray2 = [[1, 2], [3, 4], [5, 6]];
console.log(nestedArray2[0][1]); // Output: 2
// iterating through a nested array
for(let i = 0; i < nestedArray.length; i++){
    for(let j = 0; j < nestedArray[i].length; j++){
        console.log(nestedArray[i][j]);
    }
}
// iteration from the end of a nested array
for(let i = nestedArray.length - 1; i >= 0; i--){
    for(let j = nestedArray[i].length - 1; j >= 0; j--){
        console.log(nestedArray[i][j]);
    }
}
