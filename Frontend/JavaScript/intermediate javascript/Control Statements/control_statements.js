// SECTION 1: THE BASIC IF / ELSE IF / ELSE

let studentGrade = 78;

// The engine evaluates conditions from top to bottom
if (studentGrade >= 90) {
  console.log("Excellent! You received an A grade.");
} 
    else if (studentGrade >= 80) {
    console.log("Great job! You received a B grade.");
    } 
        else if (studentGrade >= 70) {
        console.log("Good work! You received a C grade.");
        } 
            else if (studentGrade >= 60) {
            console.log("You received a D grade. Keep improving!");
            }
                else {
                console.log("You received an F grade. Please try again.");
                }
