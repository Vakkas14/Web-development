// searching using indexing in an array
const products = ["Laptop", "Mobile", "Tablet", "Headphones", "Smartwatch"];

// Searching for an element using indexOf
const searchElement = "Tablet";
const index = products.indexOf(searchElement);
if (index !== -1 ){
    console.log(`${searchElement} found at index ${index}`);
} else{
    console.log(`${searchElement} not found in the array`); 
}

// searching for an element in nested array using indexOf
const nestedArray = [["Laptop", "Mobile"], ["Tablet", "Headphones"], ["Smartwatch", "Earbuds"]];
const searchNestedElement = "Headphones";
let found = false;
for (let i = 0; i < nestedArray.length; i++) {
    const innerArray = nestedArray[i];
    const index = innerArray.indexOf(searchNestedElement); 
    if (index !== -1) {
        console.log(`${searchNestedElement} found at index ${index} in inner array ${i}`);
        found = true;
        break;
    }
}
if (!found) {
    console.log(`${searchNestedElement} not found in the nested array`);
}
