// Multi-dimensional arrays are arrays that contain other arrays as their elements. 
// They can be thought of as a grid or a table, where each element is accessed using multiple indices.

// Creating a multi-dimensional array
let multiDimensionalArray = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
console.log(multiDimensionalArray);

// Accessing elements in a multi-dimensional array
console.log(multiDimensionalArray[0][1]); // Output: 2
console.log(multiDimensionalArray[1][2]); // Output: 6
console.log(multiDimensionalArray[2][0]); // Output: 7

// Modifying elements in a multi-dimensional array
multiDimensionalArray[0][1] = 20;
console.log(multiDimensionalArray); // Output: [[1, 20, 3], [4, 5, 6], [7, 8, 9]]

// Printing matrix 3x3
let matrixArr = [
    [9,8,7],
    [6,5,4],
    [3,2,1]
]
let i, j;
for(i = 0; i<matrixArr.length; i++){
    let row = "";
    for(j = 0; j<matrixArr[i].length; j++){
        row += matrixArr[i][j] + " ";
    }
    console.log(row);
}