/**
 * JavaScript Objects — Comprehensive Practice & Concepts
 * -------------------------------------------------------
 * Covers:
 * - Object creation methods
 * - Property access and manipulation
 * - Property descriptors & immutability
 * - Prototype and inheritance
 * - Object iteration
 * - Cloning (shallow & deep)
 * - Symbols and computed properties
 * - Object methods & utilities
 * - Advanced tricks & performance tips
 * - Common pitfalls and gotchas
 *
 * Run this file in Node.js or browser console to explore each concept.
 */

// ===============================
// 1. Creating Objects
// ===============================

// Object literal (most common and simple)
// const obj1 = { name: "Alice", age: 30 };
// console.log("Object literal:", obj1.name);

// const obj2 = new Object();
// obj2.name = "Bob";
// obj2.age = 25;
// console.log("Object constructor:", obj2);


//  // Object.create() - creates object with specified prototype
//  const proto={name:console.log(`Hello usama ${this.a} `)}
//  const obj3=Object.create(proto);
//  obj3.a = "Charlie";
//  // Inherited method
// console.log("Object.create:", obj3.a);

// // Factory function (returns new objects)
// function createPerson(name, age) {
//   return {
//     name,
//     age,
//     greet() {
//       console.log(`Hello, I'm ${this.name}`);
//     }
//   };
// }
// const obj4 = createPerson("Dana", 22);
// obj4.greet();


// // ===============================
// // 2. Property Access & Manipulation
// // ===============================

// const person = { name: "Frank", age: 40 };

// // Dot notation (most common)
// console.log("Name:", person.name);

// // Bracket notation (useful for dynamic keys or invalid identifiers)
// const key = "age";
// console.log("Age:", person[key]);

// // Adding property
// person.city = "London";
// console.log("Added city:", person.city);

// // Updating property
// person.age = 41;
// console.log("Updated age:", person.age);

// // Deleting property
// delete person.city;
// console.log("Deleted city:", person.city); // undefined

// // Check if property exists (own property)
// console.log("Has name?", person.hasOwnProperty("name"));

// // Check if property exists (including prototype chain)
// console.log("Has toString?", "toString" in person);

// console.log("\n");


// ===============================
// 3. Property Descriptors & Immutability
// ===============================

// const obj = { a: 1 };

// // Get descriptor of property 'a'
// const desc = Object.getOwnPropertyDescriptor(obj, 'a');
// console.log("Descriptor of 'a':", desc);

// // Define property with descriptors
// Object.defineProperty(obj, 'b', {
//   value: 2,
//   writable: false,  // cannot change value
//   enumerable: false, // won't show up in for...in or Object.keys
//   configurable: false // can't delete or change descriptor
// });

// console.log("Property 'b' value:", obj.b);

// // Trying to update 'b' (won't work because writable: false)
// obj.b = 100;
// console.log("After attempt to update 'b':", obj.b);

// // Enumerate keys
// console.log("Object.keys:", Object.keys(obj)); // ['a'] - 'b' is not enumerable

// // Object.freeze - makes object immutable (no add, delete, modify)
// const frozenObj = Object.freeze({ x: 10 });
// frozenObj.x = 20; // fails silently or throws error in strict mode
// console.log("Frozen object x:", frozenObj.x);

// // Object.seal - prevents adding/removing properties but allows changing existing values
// const sealedObj = Object.seal({ y: 5 });
// sealedObj.y = 15; // allowed
// delete sealedObj.y; // ignored
// sealedObj.z = 20; // ignored
// console.log("Sealed object:", sealedObj);

// console.log("\n");

// ===============================
// 4. Prototypes & Inheritance
// ===============================

// Every object has a prototype (except Object.prototype)
// const base = { greet() { console.log(`Hello from base`); } };
// const derived = Object.create(base);
// derived.greet(); // inherited method

// // Prototype chain
// console.log("Is base prototype of derived?", base.isPrototypeOf(derived));

// // You can override inherited properties
// derived.greet = function() { console.log("Hello from derived"); };
// derived.greet(); // overridden

// // Access prototype of an object
// console.log("Prototype of derived:", Object.getPrototypeOf(derived));

// // Classes use prototypes behind the scenes
// const p = new Person("George", 35);
// console.log("p prototype:", Object.getPrototypeOf(p));
// p.greet();

// console.log("\n");

    /**
 * Object Iteration
 * ----------------
 * Demonstrates different methods to iterate over object properties
 */

// const user = {
//   name: "Alice",
//   age: 28,
//   role: "Developer"
// };

// for(let key in user)
// {
//  console.log(`for...in: ${key} = ${user[key]}`);
// }



// // Object.keys() — returns array of own enumerable property names

// Object.keys(user).forEach(key=>{

//     console.log(`Object.keys: ${key} = ${user[key]}`);

// })

// // Object.values() — returns array of own enumerable values

// Object.values(user).forEach(value => {
//   console.log(`Object.values: ${value}`);
// });

// // Object.entries() — returns array of [key, value] pairs
// Object.entries(user).forEach(([key, value]) => {
//   console.log(`Object.entries: ${key} = ${value}`);
// });

// console.log("\n");


/**
 * Cloning Objects
 * ---------------
 * Demonstrates shallow and deep cloning techniques
 */

/**
 * Cloning Objects
 * ---------------
 * Demonstrates shallow and deep cloning techniques
 */

// Shallow copy using spread operator
// const original = { name: "Bob", address: { city: "London" } };
// const shallowCopy = { ...original };

// // Modifying nested object affects both
// shallowCopy.address.city = "Manchester";
// console.log("Original (after shallow change):", original.address.city);

// // Deep copy using structuredClone (modern browsers/Node >=17)
// const deepOriginal = { name: "Dana", contact: { email: "dana@example.com" } };
// const deepCopy = structuredClone(deepOriginal);


// const clone = structuredClone(original);

// // Modify clone
// clone.nested.skills.push("Node.js");

// // Original is untouched
// console.log("Original:", original.nested.skills); // ["JS", "React"]
// console.log("Clone:", clone.nested.skills);  
// // Modify nested object - does NOT affect original
// deepCopy.contact.email = "new@example.com";
// console.log("Original email:", deepOriginal.contact.email);

// // Deep copy alternative for older environments (using JSON)
// const deepCopyOld = JSON.parse(JSON.stringify(deepOriginal));
// deepCopyOld.contact.email = "json@example.com";
// console.log("Original email (JSON method):", deepOriginal.contact.email);

// console.log("\n");

/**
 * Symbols & Computed Properties
 * -----------------------------
 * Demonstrates advanced key types and dynamic property names
 */

// Unique key using Symbol
// Purpose:
// Symbols create unique, non-enumerable property keys.

// Even if two symbols have the same description, they are never equal.

// They are often used to hide or protect data, especially in libraries or frameworks where key collisions might occur.

// 🔐 Benefits:
// Cannot be accessed or guessed without having the exact Symbol reference.

// Not returned in for...in or Object.keys()—making them semi-private.

// const symKey = Symbol("secret");
// const obj = {
//   name: "Eve",
//   [symKey]: "This is hidden"
// };
// //if two keys same by symbol
// const symbols = Object.getOwnPropertySymbols(obj);
// console.log(symbols); // [Symbol(id), Symbol(id)]

// for (const sym of symbols) {
//   console.log(`${sym.toString()} => ${obj[sym]}`);
// }
// console.log("Symbol value (direct access):", obj[symKey]);

// // Computed property keys
// // ✅ Purpose:
// // Use dynamic expressions (usually strings or numbers) as property names.

// // Ideal when keys are not known until runtime.

// // 🎯 Benefits:
// // Enables programmatically defining property names.

// // Useful in loops, config generation, API data binding, etc.
// const dynamicKey = "score";
// const dynamicObj = {
//   [dynamicKey]: 95
// };

// console.log("Computed property:", dynamicObj.score);

// console.log("\n");


/**
 * Object Methods & Utilities
 * --------------------------
 * Useful built-in utilities
 */

// const car = {
//   brand: "Toyota",
//   year: 2020
// };

// // Object.assign — shallow merge
// const updatedCar = Object.assign({}, car, { year: 2024 });
// console.log("Merged object:", updatedCar);

// // Object.hasOwn — safer way to check own property (modern)
// console.log("Has brand?", Object.hasOwn(car, "brand"));

// // Object.fromEntries — creates object from key-value pairs
// const entries = [["fruit", "apple"], ["color", "red"]];
// const fruitObj = Object.fromEntries(entries);
// console.log("Object from entries:", fruitObj);

// console.log("\n");


// /**
//  * Advanced Tips
//  * -------------
//  */

// // Destructuring
// const student = { name: "Ali", grade: "A" };
// const { name, grade } = student;
// console.log(`Destructured: ${name} got ${grade}`);

// // Optional chaining
// const data = { user: { profile: { email: "test@test.com" } } };
// console.log("Optional chaining:", data?.user?.profile?.email);

// // Nullish coalescing (??)
// const result = data.user.age ?? "Not provided";
// console.log("Age:", result);

// console.log("\n");
/**
 * Common Pitfalls
 * ---------------
 */

// Objects vs primitive types (assignment by reference)
// let a = { value: 1 };
// let b = a;
// b.value = 2;
// console.log("a.value:", a.value); // 2 — both point to same object

// // Object keys are always strings or symbols
// const obj2 = {};
// obj2[true] = "yes";
// console.log("Boolean key as string:", obj2["true"]);

// // Loose equality with objects
// const x = {};
// const y = {};
// console.log("x == y?", x == y); // false — different references

// console.log("\n");