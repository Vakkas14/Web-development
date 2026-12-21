//Create your function below this line.
//The first parameter should be the weight and the second should be the height.
function bmiCalculator(weight, height){
    var a, bmi;
    a = height*height
    bmi = weight/a;
    return Math.round(bmi);
}

var result = bmiCalculator(65, 1.8);
console.log(result);
/* If my weight is 65Kg and my height is 1.8m, I should be able to call your function like this:

var bmi = bmiCalculator(65, 1.8); 

bmi should equal 20 when it's rounded to the nearest whole number.

*/