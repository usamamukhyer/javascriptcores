// JavaScript Abstract Equality (==) All Possible Combinations with Comments and Explanations

console.log("=== Boolean with String ===");
// Booleans convert to numbers because JS treats booleans as numeric values in coercion.
// Strings convert to numbers when compared with numbers (or booleans converted to numbers first).
console.log(true == "1");    // true
// Explanation: true → 1 (boolean to number), "1" → 1 (string to number), 1 == 1 → true

console.log(false == "0");   // true
// false → 0, "0" → 0 (both numeric 0)

console.log(false == "");    // true
// false → 0, "" → 0 (empty string converts to 0)

console.log(true == "true"); // false
// true → 1, "true" cannot be converted to a valid number → NaN, 1 == NaN → false

console.log("\n=== Boolean with Number ===");
// When comparing boolean and number, boolean converts to number before comparison.
console.log(true == 1);      // true (true → 1)
console.log(false == 0);     // true (false → 0)
console.log(true == 2);      // false (true → 1, 1 != 2)
console.log(false == -0);    // true (-0 is treated as 0 in JavaScript)

console.log("\n=== String with Number ===");
// String is converted to number for comparison with number.
// If string cannot be converted to a valid number, comparison is false.
console.log("5" == 5);       // true ("5" → 5)
console.log("05" == 5);      // true ("05" → 5, leading zero ignored)
console.log("5a" == 5);      // false ("5a" → NaN)
console.log("0" == 0);       // true ("0" → 0)
console.log("" == 0);        // true ("" → 0)

console.log("\n=== String with Boolean ===");
// Both boolean and string convert to numbers, then compared.
console.log("1" == true);    // true ("1" → 1, true → 1)
console.log("0" == false);   // true ("0" → 0, false → 0)
console.log("true" == true); // false ("true" → NaN, true → 1)
console.log("" == false);    // true ("" → 0, false → 0)

console.log("\n=== Number with String ===");
// Same as String with Number (order doesn't matter).
console.log(5 == "5");       // true
console.log(0 == "");        // true
console.log(5 == "5a");      // false

console.log("\n=== Object with Boolean ===");
// Objects are first converted to primitives (string or number) before comparison.
// Booleans convert to numbers.
console.log([] == true);     // false
// [] → "" (empty string), true → 1, "" converts to 0, so 0 == 1 → false

console.log([1] == true);    // true
// [1] → "1" (toString()), true → 1, "1" → 1

console.log({} == false);    // false
// {} → "[object Object]" (toString()), false → 0, "[object Object]" converts to NaN, NaN == 0 → false

console.log("\n=== Object with Number ===");
// Object converted to primitive (via valueOf() or toString()) before comparing to number.
console.log([42] == 42);     // true
// [42] → "42", "42" → 42 (string to number)

console.log({valueOf() { return 100; }} == 100); // true
// valueOf() returns primitive number 100, used for comparison

console.log({toString() { return "200"; }} == 200); // true
// toString() returns string "200", converted to number 200

console.log({valueOf() { return {}; }, toString() { return "300"; }} == 300); // true
// valueOf() returns object (not primitive), so toString() used instead returning "300"

console.log("\n=== Object with String ===");
// Object converts to primitive before comparing with string.
console.log([] == "");       // true ([] → "" via toString())
console.log([1] == "1");     // true ([1] → "1")
console.log([1,2] == "1,2"); // true ([1,2] → "1,2")
console.log({} == "[object Object]"); // true
// {} → "[object Object]" via toString()

console.log("\n=== Object with Object ===");
// Objects are compared by reference, not by content or coercion.
console.log([] == []);       // false (different arrays in memory)
console.log({} == {});       // false (different objects in memory)
let a = [];
console.log(a == a);         // true (same reference)

console.log("\n=== Null and Undefined ===");
console.log(null == undefined); // true (special equality rule)
console.log(null == null);      // true
console.log(undefined == undefined); // true
console.log(null == 0);         // false (null only loosely equals undefined)
console.log(undefined == 0);    // false

console.log("\n=== Special Cases with Falsy Values ===");
console.log(false == 0);        // true (false → 0)
console.log(false == "");       // true ("" → 0)
console.log(0 == "");           // true ("" → 0)
console.log("" == null);        // false (null only loosely equals undefined)

console.log("\n=== NaN comparisons ===");
console.log(NaN == NaN);        // false (NaN is not equal to anything, including itself)
console.log(NaN === NaN);       // false
console.log(isNaN(NaN));        // true (use this to check for NaN)

console.log("\n=== Summary notes ===");
console.log("1. Objects convert to primitives by calling valueOf() first, then toString() if needed.");
console.log("   - valueOf() and toString() are built-in methods, but can be overridden by user.");
console.log("2. Booleans always convert to numbers (true → 1, false → 0) during comparison.");
console.log("3. Strings convert to numbers if compared with numbers or booleans.");
console.log("4. null and undefined are loosely equal only to each other, not to other types.");
console.log("5. Objects compared by reference with === and == when both operands are objects.");

console.log("\n=== Additional Explanation about valueOf() and toString() ===");
// Both are methods inherited from Object.prototype by default.
// - valueOf(): Should return a primitive representation of the object, default returns the object itself.
// - toString(): Returns a string representation, default returns "[object Object]".
// Users can override these to control how their object converts to primitive.

const userDefinedObj = {
  valueOf() {
    return 123;           // returning primitive number
  },
  toString() {
    return "abc";         // returning string
  }
};

console.log(userDefinedObj == 123);  // true (valueOf() used first, returns 123)
console.log(userDefinedObj == "abc"); // false (valueOf() used first, no coercion to string here)

