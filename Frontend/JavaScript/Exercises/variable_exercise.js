function test() {
    var a = "3";
    var b = "8";
    
/***********Do not change the code above 👆*******/
//Write your code on lines 7 - 9:
    var temp;
    temp = a;
    a = b;
    b = temp;

    
/***********Do not change the code below 👇*******/

    console.log("a is " + a);
    console.log("b is " + b);
}

/*
    here there is swapping of two varaible where,
    its logic is very simple,

    first we have three(3) ----> varaibles that are (a, b, temp)
    here initially varaibles
    a and b have values of 3 and 8 respectively, and temp is empty.
    then we assign the value of a to temp,
    therefore temp = 3 and b = 8 and a = empty varaible
    then we assign the value of b to a,
    therefore temp = 3 and b = empty varaible and a = 8
    then we assign the value of temp to b,
    therefore temp = empty varaible and b = 3 and a = 8
    that's how the swapping of two varaibles works.
    And final output is a = 8 and b = 3
 */