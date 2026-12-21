// Practical use: applying a discount to items in an online shopping cart.
const cart = [
  { name: "T-Shirt", price: 800 },
  { name: "Shoes", price: 2500 },
  { name: "Watch", price: 4000 }
];

// map() is a higher-order function.
// The function inside map() is an anonymous callback function.
const discountedCart = cart.map(function (item) {
  return {
    name: item.name,
    originalPrice: item.price,
    discountedPrice: item.price * 0.9 // 10% discount
  };
});

console.log(discountedCart);

// Modern arrow-function version:
const discountedCart = cart.map((item) => ({
  name: item.name,
  originalPrice: item.price,
  discountedPrice: item.price * 0.9
}));
