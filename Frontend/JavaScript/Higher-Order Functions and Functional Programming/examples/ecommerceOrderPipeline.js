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

// ============================================================================
// Pure Helper Functions & Function Factories (HOFs)
// ============================================================================

/**
 * Factory HOF returning a pure predicate function to filter by minimum price and stock.
 * @param {number} minPrice
 * @returns {Function}
 */
function createEligibilityFilter(minPrice) {
    if (typeof minPrice !== "number" || minPrice < 0) {
        throw new RangeError("Minimum price must be a non-negative number.");
    }
    return (product) => product.inStock && product.price > minPrice;
}

/**
 * Factory HOF returning a pure discount transformer function.
 * @param {number} discountPercent
 * @returns {Function}
 */
function createDiscountApplier(discountPercent) {
    if (typeof discountPercent !== "number" || discountPercent < 0 || discountPercent > 100) {
        throw new RangeError("Discount percentage must be between 0 and 100.");
    }
    return (product) => {
        const discountAmount = (product.price * discountPercent) / 100;
        const discountedPrice = Number((product.price - discountAmount).toFixed(2));
        // Return a new object (immutability — never mutate original product)
        return {
            ...product,
            discountPercent,
            discountedPrice
        };
    };
}

/**
 * Pure function that adds GST tax onto a discounted price.
 * @param {number} gstRatePercent
 * @returns {Function}
 */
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

/**
 * Function composition utility: applies functions from left to right (pipe).
 * @param {...Function} fns
 * @returns {Function}
 */
const pipe = (...fns) => (input) => fns.reduce((acc, fn) => fn(acc), input);

/**
 * Runs the complete declarative order-processing pipeline without mutating input data.
 * @param {Array<Object>} products
 * @param {{ minPrice: number, discountPercent: number, gstPercent: number }} rules
 * @returns {Object} Order summary with itemized breakdown and grand total.
 */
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

// ============================================================================
// Execution & Scenario Walkthrough
// ============================================================================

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

// Error Handling Demonstration
console.log("\n=== Validation & Error Handling ===");
try {
    processOrderPipeline(catalogProducts, { minPrice: 500, discountPercent: 150, gstPercent: 18 });
} catch (err) {
    console.log("Handled error:", err.message);
}
