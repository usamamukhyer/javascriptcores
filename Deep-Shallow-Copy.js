// /**
//  * Deep Copy vs Shallow Copy in JavaScript
//  * 
//  * This file explains and demonstrates:
//  * - What is shallow copy and deep copy
//  * - Why deep copying is important for nested objects
//  * - How to achieve shallow copy and deep copy with examples
//  * - Handling special data types like Date, Map, Set, functions, undefined
//  * - Different approaches: JSON methods, Lodash, structuredClone, and custom function
//  */

// // =======================
// // 1. Shallow Copy Explanation
// // =======================
// /**
//  * Shallow copy creates a new object and copies the top-level properties.
//  * However, if the property is an object or array (nested), only the reference is copied,
//  * so nested objects are shared between original and copy.
//  */
// console.log("==== SHALLOW COPY EXAMPLE ====");

// const originalShallow = {
//   name: "John",
//   address: { city: "New York", zip: 10001 },
// };

// const shallowCopy = Object.assign({}, originalShallow); // shallow copy
// // Alternative shallow copy:
// // const shallowCopy = { ...originalShallow };

// shallowCopy.name = "Jane"; // primitive change does not affect original
// shallowCopy.address.city = "Los Angeles"; // nested object change affects original too!

// console.log("Original name:", originalShallow.name); // John
// console.log("Copy name:", shallowCopy.name); // Jane

// console.log("Original address city:", originalShallow.address.city); // Los Angeles (changed)
// console.log("Copy address city:", shallowCopy.address.city); // Los Angeles

// // Explanation:
// // The 'address' object is shared (referenced) between original and copy.
// // =======================
// // 2. Deep Copy Explanation
// // =======================
// /**
//  * Deep copy duplicates all nested objects recursively.
//  * Resulting copy is fully independent of the original, including nested properties.
//  * Changes in copy do NOT affect the original at any level.
//  */
// console.log("\n==== DEEP COPY EXAMPLE ====");

// const originalDeep = {
//   name: "Alice",
//   address: { city: "Seattle", zip: 98101 },
// };

// // Deep copy using JSON methods (simple but limited)
// const deepCopyJSON = JSON.parse(JSON.stringify(originalDeep));

// deepCopyJSON.name = "Bob";
// deepCopyJSON.address.city = "San Francisco";

// console.log("Original name:", originalDeep.name); // Alice
// console.log("Copy name:", deepCopyJSON.name); // Bob

// console.log("Original address city:", originalDeep.address.city); // Seattle (unchanged)
// console.log("Copy address city:", deepCopyJSON.address.city); // San Francisco

// Note: JSON method works only for serializable data (no functions, Dates, Maps, Sets)

// =======================
// 3. Limitations of JSON Deep Copy
// =======================
// console.log("\n==== JSON Deep Copy Limitations ====");

const objWithSpecialTypes = {
  func: () => console.log("I'm a function"),
  date: new Date(),
  map: new Map([["key1", "value1"]]),
  set: new Set([1, 2, 3]),
  undef: undefined,
};

// const copyWithJSON = JSON.parse(JSON.stringify(objWithSpecialTypes));

// console.log("Original function:", typeof objWithSpecialTypes.func); // function
// console.log("Copied function:", typeof copyWithJSON.func); // undefined

// console.log("Original date instanceof Date:", objWithSpecialTypes.date instanceof Date); // true
// console.log("Copied date instanceof Date:", copyWithJSON.date instanceof Date); // false (string)

// console.log("Original map:", objWithSpecialTypes.map); // Map { 'key1' => 'value1' }
// console.log("Copied map:", copyWithJSON.map); // {}

// console.log("Original set:", objWithSpecialTypes.set); // Set { 1, 2, 3 }
// console.log("Copied set:", copyWithJSON.set); // []

// console.log("Original undefined:", objWithSpecialTypes.undef); // undefined
// console.log("Copied undefined:", copyWithJSON.undef); // undefined property omitted (does not exist)

// console.log("Note: JSON deep copy does NOT handle functions, Dates, Maps, Sets, or undefined properly.");

// =======================
// 4. Deep Copy with Lodash _.cloneDeep()
// =======================
console.log("\n==== Deep Copy Using Lodash _.cloneDeep() ====");

// To run this example:
// 1. Run 'npm install lodash' in your project folder
// 2. Uncomment the following lines and run with Node.js

/*
const _ = require('lodash');

const lodashCopy = _.cloneDeep(objWithSpecialTypes);

console.log("Copied function:", typeof lodashCopy.func); // function (reference copied)
console.log("Copied date instanceof Date:", lodashCopy.date instanceof Date); // true
console.log("Copied map instanceof Map:", lodashCopy.map instanceof Map); // false, becomes object
console.log("Copied set instanceof Set:", lodashCopy.set instanceof Set); // false, becomes array

// Note: Lodash deep clone copies Dates correctly but does not fully clone Maps and Sets.
// Functions are copied by reference (no cloning).
*/


// 5. Deep Copy with Native structuredClone()
// =======================
console.log("\n==== Deep Copy Using structuredClone() ====");

const originalStructuredClone = {
  name: "Eve",
  date: new Date(),
  map: new Map([["key", "value"]]),
  set: new Set([4, 5, 6]),
  undef: undefined,
};

try {
  // structuredClone is available in Node.js 17+ and modern browsers
  const structuredCopy = structuredClone(originalStructuredClone);

  console.log("Original date instanceof Date:", originalStructuredClone.date instanceof Date); // true
  console.log("Copied date instanceof Date:", structuredCopy.date instanceof Date); // true

  console.log("Original map instanceof Map:", originalStructuredClone.map instanceof Map); // true
  console.log("Copied map instanceof Map:", structuredCopy.map instanceof Map); // true

  console.log("Original set instanceof Set:", originalStructuredClone.set instanceof Set); // true
  console.log("Copied set instanceof Set:", structuredCopy.set instanceof Set); // true

  console.log("Copied undefined preserved:", 'undef' in structuredCopy); // true

  // Note: structuredClone DOES NOT clone functions and will throw error if present.

} catch (error) {
  console.error("structuredClone error:", error.message);
}

