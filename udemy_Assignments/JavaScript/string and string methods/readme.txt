Strings and Their Methods
What is a String?
In JavaScript, 
a string is a sequence of characters used to represent text. 
Strings are primitive, data types and are immutable. 
This means that once a string is created, its value cannot be changed. 
Any string method that manipulates a string does not modify the original one; instead, it returns a brand-new string.
--------------------------------------------------------------------------------------------------------------------
"Strings can be created using single quotes ('), double quotes ("), or backticks (`) for template literals."
----------------------------------------------------------------------------------------------------------------------

Key Concepts & Common Methods

1. Core Mechanics
    -Length: The .length property returns the total number of characters in the string.
    -Indexing/Retrieving: Every character in a string has a 0-based index. You can access individual characters using bracket notation [index] or the modern .at(index) method (which supports negative indices to count backwards from the end).

2. Extracting Parts of a String
    -slice(start, end): Extracts a section of a string from the start index up to (but not including) the end index. If you pass negative numbers, it counts from the end of the string.
    -substring(start, end): Similar to slice, but it treats negative numbers as 0 and will swap the arguments if start is greater than end.

3. Transforming and Modifying
    -toLowerCase() / toUpperCase(): Converts all characters to lowercase or uppercase.
    -trim(): Removes whitespace from both ends of a string. (Also available as trimStart() and trimEnd()).
    -replace(search, replacement): Replaces the first occurrence of a pattern. Use replaceAll() to change every match.

4. Searching and Checking
    -includes(searchString): Returns true or false if the string contains the specified substring.
    -indexOf(searchString): Returns the index of the first occurrence of a value, or -1 if it is not found.
    -startsWith() / endsWith(): Checks if a string begins or ends with specific characters.

5. Splitting and Joining
    -split(separator): Breaks a string apart into an Array of substrings based on a specified separator character.
