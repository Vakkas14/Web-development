// NAMING & CONVENTIONS DEMO

// VALID IDENTIFIERS
let userAge = 30;         // Standard camelCase (Best Practice)
let _privateId = "xyz";   // Starting with underscore is valid (often implies private variables)
let $price = 99.99;       // Starting with a dollar sign is valid
let score2 = 100;         // Numbers inside or at the end are valid

// STYLING CONVENTIONS
const MAX_LOGIN_ATTEMPTS = 5; // UPPER_SNAKE_CASE used for fixed, unchangeable constants

class UserProfile {           // PascalCase used exclusively for Classes
    constructor(name) {
        this.name = name;
    }
}

// --- INVALID IDENTIFIERS (Uncommenting these will crash the script) ---
// let 2ndPlace = "Gold"; // ERROR: Cannot start with a number
// let user-name = "Sam"; // ERROR: Hyphens are interpreted as a minus sign
// let let = "Value";     // ERROR: 'let' is a reserved keyword