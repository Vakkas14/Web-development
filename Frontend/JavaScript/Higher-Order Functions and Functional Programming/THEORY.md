# Theory: Higher-Order Functions and Functional Programming

## 1. Introduction & Core Concepts

**Functional Programming (FP)** is a programming approach in which programs are developed by using functions to process and transform data. It focuses on writing reusable functions, avoiding unnecessary changes to data, reducing side effects, and making code easier to understand and maintain.

| Concept | Meaning |
| :--- | :--- |
| **Higher-Order Functions** | Functions that accept other functions as arguments or return functions. |
| **Callback Functions** | Functions passed as arguments to other functions. |
| **Pure Functions** | Functions that produce the same output for the same input without side effects. |
| **Side Effects** | Changes or interactions outside a function's returned result. |
| **Function Composition** | Combining multiple functions to produce a result. |
| **Declarative Programming** | Describing *what* result is required. |
| **Imperative Programming** | Describing step-by-step *how* to achieve a result. |
| **Immutability** | Avoiding changes to existing data after it is created. |
| **Array Method Chaining** | Connecting multiple array methods to process data. |

---

## 2. Part 1: Higher-Order Functions & Callbacks

### 2.1 Higher-Order Functions (HOFs)
A **Higher-Order Function** performs at least one of the following:
1. Accepts another function as an argument.
2. Returns another function as its result.

```js
function calculate(a, b, operation) {
    return operation(a, b);
}
const add = (x, y) => x + y;
console.log(calculate(10, 20, add)); // 30
```

> **Important:** Pass `anotherFunction` (the reference), **not** `anotherFunction()` (which invokes it immediately).

### 2.2 Functions Returning Functions & Closures
When an outer function returns an inner function, the inner function remembers the outer function's parameters and local variables—this is called a **closure**.

```js
function multiplier(factor) {
    return function (number) {
        return number * factor;
    };
}
const double = multiplier(2);
console.log(double(10)); // 20
```

### 2.3 Synchronous vs. Asynchronous Callbacks
| Type | Definition | Example |
| :--- | :--- | :--- |
| **Synchronous Callback** | Executes immediately during the receiving function's execution. | `arr.forEach(callback)` |
| **Asynchronous Callback** | Executes later, after a timer, event, or I/O operation completes. | `setTimeout(callback, 2000)` |

---

## 3. Part 2: Pure Functions, Impure Functions & Side Effects

### 3.1 Pure Functions
A **pure function** satisfies two rules:
1. Always produces the **same output** for the **same input**.
2. Causes **no side effects** (does not modify external variables, arrays, objects, DOM, or I/O).

### 3.2 Impure Functions & Side Effects
An **impure function** depends on changing external state (e.g., `Math.random()`, global counters) or produces **side effects** such as modifying global variables, mutating objects/arrays (`numbers.push(50)`), DOM manipulation, API requests, or `console.log()`.

| Feature | Pure Function | Impure Function |
| :--- | :--- | :--- |
| **Output** | Same input → same output | May depend on external state |
| **External Data** | Does not depend on or modify external state | May access or modify external state |
| **Side Effects** | None | May produce side effects |
| **Predictability & Testing** | Highly predictable; easy to test | Harder to test; may need mocking |
| **Example** | `return a + b;` | `total += value;` |

---

## 4. Part 3: Function Composition & Programming Styles

### 4.1 Function Composition
**Function composition** combines two or more functions so the output of one becomes the input of the next:
```js
const compose = (f, g) => (value) => f(g(value));
```

### 4.2 Declarative vs. Imperative Programming
| Feature | Declarative Programming | Imperative Programming |
| :--- | :--- | :--- |
| **Meaning** | Describes *what* result is required | Describes *how* to achieve the result |
| **Code Style** | Shorter, expressive | Explicit step-by-step instructions |
| **Common Tools** | `map()`, `filter()`, `reduce()` | `for`, `while`, `if`, manual pushes |
| **Example** | `arr.filter(n => n > 20)` | `for` loop with `if` and `result.push()` |

---

## 5. Part 4 & 5: Array Method Chaining (`filter`, `map`, `reduce`)

| Feature | `map()` | `filter()` | `reduce()` |
| :--- | :--- | :--- | :--- |
| **Main Purpose** | Transforms each element | Selects matching elements | Combines elements into one value |
| **Callback Returns** | Transformed value | Boolean (`true` / `false`) | Updated accumulator |
| **Return Value** | New array (same length) | New array (<= original length) | Single accumulated value |
| **Mutates Original?** | No | No | No |

> **Chaining Note:** `map()` and `filter()` return arrays, so they can be chained. `forEach()` returns `undefined` and cannot be chained as an intermediate step. Always provide an `initialValue` to `reduce()` to avoid errors on empty arrays.

---

## 6. Part 6: Immutability

**Immutability** means avoiding modifications to existing data after creation. Instead, create a new copy with the desired changes:
- **Arrays:** `[...arr, newItem]`, `arr.map()`, `arr.filter()`, `arr.concat()`, `arr.slice()`.
- **Objects:** `{ ...user, age: 25 }` (shallow copy) or `structuredClone(user)` (deep copy).
- **`const` vs. Immutability:** `const` prevents reassigning the variable binding, **not** mutating the contents of an array or object.

---

## 7. Architecture & Workflow Explanation

```text
  Original Data (Unchanged)
         │
         ▼
  .filter(predicate)  ──► New Filtered Array
         │
         ▼
  .map(transformer)   ──► New Transformed Array
         │
         ▼
  .reduce(reducer, 0) ──► Final Accumulated Result
```

---

## 8. Notes for Beginners

- **Never forget `return` inside `{}` arrow functions:** `arr.map(n => { n * 2 })` returns `[undefined, ...]`. Either write `arr.map(n => n * 2)` or `arr.map(n => { return n * 2; })`.
- **Always pass an initial value to `reduce()`:** Writing `[].reduce((a, b) => a + b)` without `, 0` throws a `TypeError` on an empty array.
- **Use `structuredClone()` for nested objects:** `{ ...user }` only copies the first level; nested objects inside `user` still share the same reference.
- **Side effects aren't evil—just isolate them:** Real apps must log, fetch APIs, and update UI, so keep business logic pure and push side effects to the edges.
