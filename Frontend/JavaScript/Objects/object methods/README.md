# JavaScript Object Methods

![Object Methods Overview](assets/object-methods-overview.svg)

## Introduction

JavaScript's built-in `Object` constructor provides powerful static utility methods for inspecting, iterating, copying, merging, and protecting objects. Instead of writing manual loops or fragile property checks, developers can use standardized methods such as `Object.keys()`, `Object.values()`, `Object.entries()`, `Object.assign()`, `Object.freeze()`, `Object.seal()`, and `Object.hasOwn()` to write cleaner, safer, and more predictable code.

---

## Theory Explanation

Built-in static `Object` methods fall into three primary categories:

1. **Inspection & Iteration:**
   - `Object.keys(obj)` returns an array of an object's own enumerable property names.
   - `Object.values(obj)` returns an array of an object's own enumerable property values.
   - `Object.entries(obj)` returns an array of `[key, value]` pairs, ideal for iteration or converting objects to `Map`.
2. **Copying & Merging:**
   - `Object.assign(target, ...sources)` copies own enumerable properties from one or more source objects into a target object using a **shallow copy**.
3. **Immutability, Structure Protection & Ownership:**
   - `Object.freeze(obj)` prevents adding, deleting, or modifying own properties (shallow freeze).
   - `Object.seal(obj)` prevents adding or deleting properties while still allowing updates to existing writable properties (shallow seal).
   - `Object.hasOwn(obj, prop)` safely checks whether `prop` belongs directly to `obj` without traversing the prototype chain.

For full definitions, comparison tables, and beginner notes, see [THEORY.md](./THEORY.md).

---

## Working Principle

1. **Enumerable Own-Property Extraction:** `Object.keys()`, `Object.values()`, and `Object.entries()` scan only the object's **own** (non-inherited) **enumerable** string-keyed properties and return standard JavaScript arrays so you can chain `.map()`, `.filter()`, or `.forEach()`.
2. **Shallow Property Assignment:** `Object.assign(target, source)` iterates over `source`'s own enumerable properties and assigns them onto `target`, mutating and returning `target`. Passing `{}` as the first argument creates a new shallow copy.
3. **Property Descriptor Locking:** `Object.freeze()` marks all existing properties as non-writable and non-configurable and prevents new extensions. `Object.seal()` marks properties as non-configurable and prevents extensions, while leaving writable properties mutable.
4. **Direct Ownership Verification:** `Object.hasOwn(obj, prop)` checks the object's own property table directly, avoiding false positives from inherited prototype methods like `toString`.

---

## Key Features

- **Array-Based Iteration:** Converts object keys, values, or entries into arrays compatible with all array methods.
- **Non-Mutating Merging:** Passing `{}` to `Object.assign({}, a, b)` merges configurations cleanly without altering `a` or `b`.
- **Two-Tier Protection:** Choose between complete shallow immutability (`Object.freeze`) and structural locking (`Object.seal`).
- **Prototype-Safe Checks:** `Object.hasOwn()` works reliably even on objects created with `Object.create(null)`.
- **Strict-Mode Safety:** Violations on frozen or sealed objects throw explicit `TypeError`s in `"use strict"` mode.

---

## Advantages

- **Cleaner Code:** Replaces verbose `for...in` + `hasOwnProperty` boilerplate with concise one-liners.
- **Predictable State Management:** Helps prevent accidental mutations in configuration objects, constants, and application state.
- **Safer Property Validation:** `Object.hasOwn()` prevents prototype-pollution and inherited-key bugs.
- **Standardized & Built-In:** Zero external dependencies required across modern Node.js and browsers.

---

## Disadvantages

- **Shallow Behavior Only:** `Object.assign()`, `Object.freeze()`, and `Object.seal()` only operate one level deep—nested objects remain mutable and shared by reference.
- **Silent Failures in Sloppy Mode:** Without `"use strict"`, mutating a frozen or sealed object fails silently instead of throwing an error.
- **Allocation Overhead:** `Object.keys()`, `Object.values()`, and `Object.entries()` allocate new arrays in memory on every call.
- **Ignores Non-Enumerable & Symbol Keys (for keys/values/entries):** Non-enumerable properties are skipped by inspection methods.

---

## Real-World Applications

- **Configuration & Environment Merging:** Combining default app settings with environment overrides via `Object.assign({}, defaults, envOverrides)`.
- **Immutable Constants & Enums:** Locking API endpoints, status codes, and production configs with `Object.freeze()`.
- **Controlled Runtime State:** Protecting feature-flag objects with `Object.seal()` so existing flags can be toggled without allowing arbitrary keys.
- **API Payload & Form Serialization:** Iterating over form fields or API JSON responses using `Object.entries()`.
- **Security & Input Validation:** Verifying user-submitted keys against an allowlist using `Object.hasOwn()`.

---

## Project Structure

```text
object methods/
├── README.md
├── THEORY.md
├── EXAMPLE.md
├── read.txt
├── src/
│   ├── 01_objectKeys.js
│   ├── 02_objectValues.js
│   ├── 03_objectEntries.js
│   ├── 04_objectAssign.js
│   ├── 05_objectFreeze.js
│   ├── 06_objectSeal.js
│   ├── 07_objectHasOwn.js
│   └── objectMethods.js
├── examples/
│   └── configSecurityManager.js
└── assets/
    └── object-methods-overview.svg
```

### Quick Start

Run any individual topic file, the combined core implementation, or the complex real-world example using Node.js:

```bash
node src/01_objectKeys.js
node src/objectMethods.js
node examples/configSecurityManager.js
```

---

## Conclusion

JavaScript's static `Object` methods give you fine-grained control over how objects are inspected, merged, and protected. Understanding the distinctions between `keys`/`values`/`entries`, shallow copying with `Object.assign()`, and shallow protection with `Object.freeze()` vs. `Object.seal()` is essential for writing robust, production-grade JavaScript.
