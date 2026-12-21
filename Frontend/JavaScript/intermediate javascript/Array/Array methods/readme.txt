1. Adding and Removing Array Elements
2. Extracting and Modifying Array Elements
3. Searching Array Elements
4. Iterating and Transforming Array Elements

1. Adding and Removing Array Elements
{
  "arrayMethods": [
    {
      "name": "push",
      "description": "Adds one or more elements to the end of an array."
    },
    {
      "name": "pop",
      "description": "Removes the last element from an array and returns it."
    },
    {
      "name": "shift",
      "description": "Removes the first element from an array and returns it."
    },
    {
      "name": "unshift",
      "description": "Adds one or more elements to the beginning of an array."
    }
  ]
}


2. Extracting and Modifying Array Elements
{
  "category": "Extracting and Modifying Array Elements",
  "methods": [
    {
      "name": "slice",
      "purpose": "Extracts a portion of an array and returns it as a new array.",
      "syntax": "arr.slice(start, end)",
      "example": "arr.slice(1, 3)",
      "modifiesOriginalArray": false,
      "returnValue": "New array containing extracted elements",
      "note": "The ending index is excluded."
    },
    {
      "name": "splice",
      "purpose": "Adds, removes, or replaces elements at a specified position.",
      "syntax": "arr.splice(start, deleteCount, items)",
      "example": "arr.splice(1, 2, 50)",
      "modifiesOriginalArray": true,
      "returnValue": "Array containing removed elements",
      "note": "Uses deleteCount instead of an ending index."
    },
    {
      "name": "concat",
      "purpose": "Combines two or more arrays and returns a new array.",
      "syntax": "arr1.concat(arr2)",
      "example": "arr1.concat(arr2)",
      "modifiesOriginalArray": false,
      "returnValue": "New combined array"
    }
  ],
  "comparison": {
    "slice": {
      "purpose": "Extracts a portion of an array",
      "modifiesOriginalArray": false,
      "secondParameter": "Ending index (excluded)",
      "returnValue": "New array of extracted elements"
    },
    "splice": {
      "purpose": "Adds, removes, or replaces elements",
      "modifiesOriginalArray": true,
      "secondParameter": "Number of elements to delete",
      "returnValue": "Array of removed elements"
    }
  }
}


3. Searching Array Elements
{
  "category": "Searching Array Elements",
  "methods": [
    {
      "name": "indexOf",
      "searchBy": "Exact value",
      "return": "First matching index or -1",
      "example": "arr.indexOf(20)"
    },
    {
      "name": "lastIndexOf",
      "searchBy": "Exact value",
      "return": "Last matching index or -1",
      "example": "arr.lastIndexOf(20)"
    },
    {
      "name": "includes",
      "searchBy": "Exact value",
      "return": "true or false",
      "example": "arr.includes(20)"
    },
    {
      "name": "find",
      "searchBy": "Condition",
      "return": "First matching element or undefined",
      "example": "arr.find(n => n > 20)"
    },
    {
      "name": "findIndex",
      "searchBy": "Condition",
      "return": "Index of first matching element or -1",
      "example": "arr.findIndex(n => n > 20)"
    }
  ]
}

4. Iterating and Transforming Array Elements
{
  "category": "Iterating and Processing Array Elements",
  "methods": [
    {
      "name": "forEach",
      "purpose": "Executes a callback function for each array element",
      "returns": "undefined",
      "example": "arr.forEach(n => console.log(n))"
    },
    {
      "name": "map",
      "purpose": "Transforms each element and creates a new array",
      "returns": "New array",
      "example": "arr.map(n => n * 2)"
    },
    {
      "name": "filter",
      "purpose": "Selects elements that satisfy a condition",
      "returns": "New array",
      "example": "arr.filter(n => n > 20)"
    },
    {
      "name": "reduce",
      "purpose": "Combines all elements into a single value",
      "returns": "Single accumulated value",
      "example": "arr.reduce((sum, n) => sum + n, 0)"
    }
  ]
}

