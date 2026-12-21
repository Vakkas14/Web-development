/*
function createDiscountCalculator(discountPercent) {
  return function (price) {
    return price - (price * discountPercent) / 100;
  };
}

const studentDiscount = createDiscountCalculator(10);

console.log(studentDiscount(100)); // 90
console.log(studentDiscount(50));  // 45
 */
function createDiscountCalculator(discountPercent) {
  return function (price) {
    return price - (price * discountPercent) / 100;
  };
}

const studentDiscount = createDiscountCalculator(10);

console.log(studentDiscount(100)); // 90
console.log(studentDiscount(50));  // 45