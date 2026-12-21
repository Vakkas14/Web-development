# Theory: JavaScript Built-in Object Methods

## 1. Definitions & Core Methods

JavaScript provides static methods on the global `Object` constructor to inspect, copy, and protect objects.

### 1.1 `Object.keys(object)`
- **Definition:** Returns an array containing all **own enumerable** property names (keys) of an object.
- **Important Info:** Returns only keys (strings), not values.
```js
const student = { name: "Amit", age: 21 };
console.log(Object.keys(student)); // ["name", "age"]
```

### 1.2 `Object.values(object)`
- **Definition:** Returns an array containing all **own enumerable** property values of an object.
- **Important Info:** Returns only values, not keys.
```js
const student = { name: "Amit", age: 21 };
console.log(Object.values(student)); // ["Amit", 21]
```

### 1.3 `Object.entries(object)`
- **Definition:** Returns an array of `[key, value]` pairs for all own enumerable properties.
- **Important Info:** Ideal for looping through both keys and values together.
```js
const student = { name: "Amit", age: 21 };
console.log(Object.entries(student)); // [["name", "Amit"], ["age", 21]]
```

### 1.4 `Object.assign(target, ...sources)`
- **Definition:** Copies all own enumerable properties from one or more source objects into a target object.
- **Important Info:** Modifies and returns the `target` object; performs a **shallow copy**.
```js
const defaults = { theme: "light", pageSize: 20 };
const custom = { theme: "dark" };
const merged = Object.assign({}, defaults, custom);
// merged -> { theme: "dark", pageSize: 20 }
```

### 1.5 `Object.freeze(object)`
- **Definition:** Prevents adding new properties, deleting existing properties, or changing existing property values.
- **Important Info:** Returns the same object; performs a **shallow freeze**.
```js
const config = Object.freeze({ port: 8080 });
```

### 1.6 `Object.seal(object)`
- **Definition:** Prevents adding or deleting properties, while still allowing updates to existing writable properties.
- **Important Info:** Returns the same object; property descriptors cannot be reconfigured.
```js
const session = Object.seal({ status: "active" });
session.status = "idle"; // Allowed
```

### 1.7 `Object.hasOwn(object, propertyName)`
- **Definition:** Checks whether an object directly contains a specified own property.
- **Important Info:** Returns a boolean (`true` or `false`); does **not** check inherited prototype properties.
```js
const user = { name: "Amit" };
console.log(Object.hasOwn(user, "name"));     // true
console.log(Object.hasOwn(user, "toString")); // false
```

---

## 2. Important Differences

### Inspection Methods Comparison

| Feature | `Object.keys()` | `Object.values()` | `Object.entries()` |
| :--- | :--- | :--- | :--- |
| **Returns** | Property names | Property values | Key-value pairs |
| **Return Type** | Array of strings | Array of values | Array of `[key, value]` arrays |
| **Example** | `["name", "age"]` | `["Amit", 21]` | `[["name", "Amit"], ["age", 21]]` |
| **Main Purpose** | Get keys | Get values | Get keys and values together |

### Protection Methods Comparison

| Feature | `Object.freeze()` | `Object.seal()` |
| :--- | :--- | :--- |
| **Add new properties** | Not allowed | Not allowed |
| **Delete properties** | Not allowed | Not allowed |
| **Update existing properties** | Not allowed | Allowed (if writable) |
| **Change property descriptors** | Not allowed | Not allowed |
| **Returns** | Same object | Same object |
| **Main Purpose** | Prevent all property changes | Protect object structure |

---

## 3. Important Concepts to Remember

| Concept | Explanation | Example |
| :--- | :--- | :--- |
| **Own property** | A property directly belonging to the object. | `Object.hasOwn(user, "name")` |
| **Enumerable property** | A property included by methods such as `Object.keys()`. | `Object.keys(user)` |
| **Shallow copy** | Copies top-level properties, while nested objects remain shared references. | `Object.assign({}, user)` |
| **Target object** | The object that receives copied properties. | `Object.assign(target, source)` |
| **Source object** | The object from which properties are copied. | `Object.assign(target, source)` |
| **Frozen object** | An object whose own properties cannot be added, removed, or changed. | `Object.freeze(user)` |
| **Sealed object** | An object whose structure is locked, though existing writable values can change. | `Object.seal(user)` |
| **Boolean result** | A value that is either `true` or `false`. | `Object.hasOwn(user, "age")` |
| **Shallow protection** | Freezing or sealing an object does not automatically freeze or seal nested objects. | `Object.freeze(user)` |

---

## 4. Architecture & Workflow Explanation

```text
  Source Objects (defaults, overrides)
                 │
                 ▼  Object.assign({}, defaults, overrides)
         [ Merged Object ]
                 │
        ┌────────┴────────────────┐
        ▼                         ▼
  Object.freeze(obj)        Object.seal(obj)
  (Read-only constants)     (Fixed schema, mutable values)
        │                         │
        └────────┬────────────────┘
                 ▼
  Inspection & Validation:
  Object.keys() / Object.values() / Object.entries() / Object.hasOwn()
```

---

## 5. Notes for Beginners

- **Always use `"use strict";` when working with `freeze()` and `seal()`:** Without strict mode, illegal assignments fail silently, making bugs hard to spot. With `"use strict";`, JavaScript throws a clear `TypeError`.
- **Pass `{}` as the target in `Object.assign({}, a, b)`:** If you pass `Object.assign(a, b)`, it mutates `a` in place. Passing `{}` ensures `a` stays untouched.
- **Remember shallow copy & shallow freeze:** If `user = { profile: { city: "Pune" } }`, `Object.freeze(user)` stops `user.profile = ...`, but `user.profile.city = "Mumbai"` still succeeds unless you also freeze `user.profile`.
- **Prefer `Object.hasOwn(obj, key)` over `obj.hasOwnProperty(key)`:** `Object.hasOwn` is safer because it works even if an object has no prototype (`Object.create(null)`) or defines its own `hasOwnProperty` key.
