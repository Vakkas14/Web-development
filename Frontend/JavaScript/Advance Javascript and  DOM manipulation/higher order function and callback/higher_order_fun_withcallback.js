// Practical use: reusable product filtering in an e-commerce app.
const products = [
  { name: "Laptop", price: 65000, inStock: true },
  { name: "Mouse", price: 1200, inStock: false },
  { name: "Keyboard", price: 3500, inStock: true }
];

// Higher-order function: receives another function as an argument
function filterProducts(productList, condition) {
  const result = [];

  for (const product of productList) {
    if (condition(product)) {
      result.push(product);
    }
  }

  return result;
}

// Callback function
function isInStock(product) {
  return product.inStock === true;
}

const availableProducts = filterProducts(products, isInStock);

console.log(availableProducts);
// Laptop and Keyboard