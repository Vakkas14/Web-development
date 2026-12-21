function lifeInWeeks(age) {
    
/************Don't change the code above************/    
    
    //Write your code here.
    const yearsRemaining = 90 - age;
    const days = yearsRemaining * 365;
    const weeks = yearsRemaining * 52;
    const months = yearsRemaining * 12;
    
    console.log("You have " + days + " days, " + weeks + " weeks, and " + months + " months left.");
/*************Don't change the code below**********/
}

/*
    logic is given below,    
    here main thing is,
    in 1year ---> 365 days
    in 1year ---> 52 weeks
    in 1year ---> 12 months
    therefore we can calculate the remaining days, weeks and months by multiplying the years remaining with 365, 52 and 12 respectively.
    And final output is "You have x days, y weeks, and z months left."

    process is as follows,
    here we have a function called lifeInWeeks which takes age as an argument.
    then we calculate the years remaining by subtracting the age from 90.
    then we calculate the days, weeks and months remaining by multiplying the years remaining with 365, 52 and 12 respectively.
    finally we print the result in the console.
*/