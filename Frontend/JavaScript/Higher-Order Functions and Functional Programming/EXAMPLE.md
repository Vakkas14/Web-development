# Complex Example: E-Commerce Product & Order Processing Pipeline

## Problem Statement

An online store has a product catalog containing items with varying prices and stock statuses. We need to build a functional order-processing pipeline that:
1. Filters only **in-stock** products priced **greater than ₹500**.
2. Applies a **10% discount** to each eligible item.
3. Applies **18% GST** on top of the discounted price.
4. Computes the total item count, subtotal after discount, total tax, and grand total.
5. Keeps the original `catalogProducts` array completely **immutable** and validates invalid rules.

---

## Solution Approach

1. **Function Factories (HOFs + Closures):** `createEligibilityFilter(minPrice)`, `createDiscountApplier(discountPercent)`, and `createTaxApplier(gstRatePercent)` validate configuration arguments once and return pure functions.
2. **Function Composition (`pipe`):** Combines `createDiscountApplier(10)` and `createTaxApplier(18)` into a single `applyPricing` transformation function.
3. **Declarative Chaining (`filter` → `map` → `reduce`):**
   - `.filter(isEligible)` selects in-stock items above ₹500.
   - `.map(applyPricing)` returns new product objects with `discountedPrice`, `tax`, and `finalPrice` using object spread (`{ ...product }`).
   - `.reduce(...)` aggregates `itemCount`, `subtotalAfterDiscount`, `totalTax`, and `grandTotal` into a single summary object.

---

## Complete Code

Source file: [`examples/ecommerceOrderPipeline.js`](./examples/ecommerceOrderPipeline.js)

```javascript
/**
 * @file ecommerceOrderPipeline.js
 * @description Complex Real-World Example: E-Commerce Product & Order Processing Pipeline.
 * Combines Higher-Order Functions, Callbacks, Closures, Pure Functions, Function Composition,
 * Declarative Array Method Chaining (filter, map, reduce), and Immutability.
 */

"use strict";

const catalogProducts = [
    { id: "P101", name: "Laptop", category: "Electronics", price: 60000, inStock: true },
    { id: "P102", name: "Mouse", category: "Electronics", price: 400, inStock: true },
    { id: "P103", name: "Keyboard", category: "Electronics", price: 1500, inStock: true },
    { id: "P104", name: "Monitor", category: "Electronics", price: 12000, inStock: true },
    { id: "P105", name: "Desk Chair", category: "Furniture", price: 8500, inStock: false },
    { id: "P106", name: "USB-C Hub", category: "Electronics", price: 2200, inStock: true }
];

function createEligibilityFilter(minPrice) {
    if (typeof minPrice !== "number" || minPrice < 0) {
        throw new RangeError("Minimum price must be a non-negative number.");
    }
    return (product) => product.inStock && product.price > minPrice;
}

function createDiscountApplier(discountPercent) {
    if (typeof discountPercent !== "number" || discountPercent < 0 || discountPercent > 100) {
        throw new RangeError("Discount percentage must be between 0 and 100.");
    }
    return (product) => {
        const discountAmount = (product.price * discountPercent) / 100;
        const discountedPrice = Number((product.price - discountAmount).toFixed(2));
        return {
            ...product,
            discountPercent,
            discountedPrice
        };
    };
}

function createTaxApplier(gstRatePercent) {
    if (typeof gstRatePercent !== "number" || gstRatePercent < 0) {
        throw new RangeError("GST rate must be non-negative.");
    }
    return (product) => {
        const tax = Number(((product.discountedPrice * gstRatePercent) / 100).toFixed(2));
        return {
            ...product,
            tax,
            finalPrice: Number((product.discountedPrice + tax).toFixed(2))
        };
    };
}

const pipe = (...fns) => (input) => fns.reduce((acc, fn) => fn(acc), input);

function processOrderPipeline(products, rules) {
    if (!Array.isArray(products)) {
        throw new TypeError("Products must be an array.");
    }

    const isEligible = createEligibilityFilter(rules.minPrice);
    const applyPricing = pipe(
        createDiscountApplier(rules.discountPercent),
        createTaxApplier(rules.gstPercent)
    );

    const processedItems = products
        .filter(isEligible)
        .map(applyPricing);

    const summary = processedItems.reduce(
        (acc, item) => ({
            itemCount: acc.itemCount + 1,
            subtotalAfterDiscount: Number((acc.subtotalAfterDiscount + item.discountedPrice).toFixed(2)),
            totalTax: Number((acc.totalTax + item.tax).toFixed(2)),
            grandTotal: Number((acc.grandTotal + item.finalPrice).toFixed(2))
        }),
        { itemCount: 0, subtotalAfterDiscount: 0, totalTax: 0, grandTotal: 0 }
    );

    return {
        items: processedItems.map(({ id, name, price, discountedPrice, tax, finalPrice }) => ({
            id,
            name,
            originalPrice: price,
            discountedPrice,
            tax,
            finalPrice
        })),
        summary
    };
}

console.log("=== E-Commerce Functional Order Processing Pipeline ===\n");

const orderResult = processOrderPipeline(catalogProducts, {
    minPrice: 500,
    discountPercent: 10,
    gstPercent: 18
});

console.log("Processed Eligible Items (In-Stock & Price > 500):");
console.table(orderResult.items);

console.log("Order Financial Summary:");
console.log(orderResult.summary);

console.log("\nOriginal Laptop Price (Immutability Check):", catalogProducts[0].price);

console.log("\n=== Validation & Error Handling ===");
try {
    processOrderPipeline(catalogProducts, { minPrice: 500, discountPercent: 150, gstPercent: 18 });
} catch (err) {
    console.log("Handled error:", err.message);
}
```

---

## Step-by-Step Explanation

1. **Filtering (`filter`):** `Mouse` (price 400 <= 500) and `Desk Chair` (`inStock: false`) are excluded. Four items remain: `Laptop`, `Keyboard`, `Monitor`, and `USB-C Hub`.
2. **Composed Transformation (`pipe` + `map`):** Each remaining item gets a 10% discount (`60000` → `54000`) and then 18% GST (`54000 * 0.18 = 9720`, `finalPrice = 63720`).
3. **Aggregation (`reduce`):** Accumulates all 4 items into `subtotalAfterDiscount: 68130`, `totalTax: 12263.4`, and `grandTotal: 80393.4`.
4. **Immutability & Validation:** `catalogProducts[0].price` remains `60000`, and an invalid discount (`150%`) throws a `RangeError` caught cleanly.

---

## Expected Output

Running `node examples/ecommerceOrderPipeline.js` produces:

```text
=== E-Commerce Functional Order Processing Pipeline ===

Processed Eligible Items (In-Stock & Price > 500):
┌─────────┬────────┬─────────────┬───────────────┬─────────────────┬───────┬────────────┐
│ (index) │ id     │ name        │ originalPrice │ discountedPrice │ tax   │ finalPrice │
├─────────┼────────┼─────────────┼───────────────┼─────────────────┼───────┼────────────┤
│ 0       │ 'P101' │ 'Laptop'    │ 60000         │ 54000           │ 9720  │ 63720      │
│ 1       │ 'P103' │ 'Keyboard'  │ 1500          │ 1350            │ 243   │ 1593       │
│ 2       │ 'P104' │ 'Monitor'   │ 12000         │ 10800           │ 1944  │ 12744      │
│ 3       │ 'P106' │ 'USB-C Hub' │ 2200          │ 1980            │ 356.4 │ 2336.4     │
└─────────┴────────┴─────────────┴───────────────┴─────────────────┴───────┴────────────┘
Order Financial Summary:
{
  itemCount: 4,
  subtotalAfterDiscount: 68130,
  totalTax: 12263.4,
  grandTotal: 80393.4
}

Original Laptop Price (Immutability Check): 60000

=== Validation & Error Handling ===
Handled error: Discount percentage must be between 0 and 100.
```
