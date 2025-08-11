// =======================================================
// Functions in JS — Declarations, Expressions, Arrow, etc.
// (Study notes with runnable, safe console.log examples)
// =======================================================

// -------------------------------------------------------
// 1) Function Statement aka Function Declaration
//    - Named function at top level of a scope
//    - Hoisted with its full body (you can call it before it appears)
// -------------------------------------------------------
a(); // ✅ works due to hoisting
function a() {
  console.log("[decl] a called");
}

// -------------------------------------------------------
// 2) Function Expression
//    - A function value assigned to a variable/const
//    - The variable is hoisted (var→undefined; let/const→TDZ) BUT
//      the function body is NOT hoisted to be callable early
// -------------------------------------------------------
try {
  b(); // ❌ TypeError/ReferenceError (depends on var/let/const); not initialized yet
} catch (e) {
  console.log("[expr] calling b early ->", e.toString());
}

const b = function (param1) {
  // Anonymous function expression (no name after 'function')
  console.log("[expr] b called with param1:", param1);
  // Return another function to demonstrate first-class + closures
  return function xyz() {
    console.log("[expr] inner function xyz running");
  };
};

const inner = b("hello"); // now b exists
inner(); // runs xyz()

// -------------------------------------------------------
// 3) Anonymous Function
//    - A function without a name (most common as callbacks)
// -------------------------------------------------------
[1, 2, 3].forEach(function (n) {
  // anonymous callback
  // (Engine assigns a helpful name in devtools sometimes)
});

// -------------------------------------------------------
// 4) Named Function Expression
//    - Function expression that includes an internal name
//    - Good for stack traces & self-recursion
//    - Name is visible ONLY inside the function’s own body
// -------------------------------------------------------
const factorial = function fact(n) {
  if (n <= 1) return 1;
  // can call `fact` (the internal name), not `factorial`, for recursion
  return n * fact(n - 1);
};
console.log("[named expr] factorial(5) =", factorial(5));
// console.log(fact(3)); // ❌ ReferenceError: fact is not defined (outside the function body)

// -------------------------------------------------------
// 5) Parameters vs Arguments
//    - Parameters: variable names in the function definition (placeholders)
//    - Arguments: actual values passed at call time
//    - Rest parameters gather extra args; 'arguments' is legacy (not in arrow)
// -------------------------------------------------------
function demoParams(a, b = 10, ...rest) {
  console.log("[params] a:", a, "b (default=10):", b, "rest:", rest);
  console.log("[params] arguments-like (classic):", arguments); // works in normal functions
}
demoParams(1);
demoParams(1, 2, 3, 4, 5);

// -------------------------------------------------------
// 6) First-Class Functions (a.k.a. Functions are values)
//    - Assign to variables, pass as arguments, return from functions
// -------------------------------------------------------
function greeter(name) {
  return `Hello, ${name}!`;
}

// assign to a variable
const fnRef = greeter;
// pass as an argument (Higher-Order Function example)
function runTwice(fn, value) {
  console.log("[first-class] 1:", fn(value));
  console.log("[first-class] 2:", fn(value));
}
runTwice(fnRef, "Akshay");

// return a function (factory)
function makeAdder(x) {
  return function (y) {
    return x + y; // closure captures x
  };
}
const add10 = makeAdder(10);
console.log("[first-class] add10(7) =", add10(7)); // 17

// -------------------------------------------------------
// 7) Arrow Functions (=>)
//    - Short syntax
//    - Lexical 'this' (does not rebind 'this')
//    - No 'arguments' object (use rest ...args)
//    - Cannot be used as constructors (no 'new')
//    - No 'prototype'
// -------------------------------------------------------
const square = (n) => n * n;            // concise body, implicit return
const add = (a, b) => { return a + b }; // block body, explicit return
console.log("[arrow] square(5) =", square(5), "| add(2,3) =", add(2, 3));

// Lexical this example:
const counter = {
  value: 0,
  // If we used a normal function in setInterval, 'this' might not be 'counter'
  start() {
    this.value = 0;
    this._id = setInterval(() => {
      // arrow inherits 'this' from 'start' (so it is 'counter')
      this.value++;
      if (this.value === 3) clearInterval(this._id);
      console.log("[arrow this] value:", this.value);
    }, 50);
  }
};
counter.start();

// Arrow + rest (since there's no 'arguments' in arrow)
const sumAll = (...nums) => nums.reduce((s, n) => s + n, 0);
console.log("[arrow] sumAll(1,2,3,4) =", sumAll(1, 2, 3, 4));

// -------------------------------------------------------
// 8) IIFE — Immediately Invoked Function Expression
//    - Creates a new scope immediately (classic pattern pre-ES6)
// -------------------------------------------------------
(function () {
  const scoped = "private";
  console.log("[IIFE] runs immediately with private scope");
})();
// console.log(scoped); // ❌ ReferenceError

// -------------------------------------------------------
// 9) Hoisting Differences (Declaration vs Expression)
// -------------------------------------------------------
// Function Declaration → fully hoisted:
declHoisted();
function declHoisted() {
  console.log("[hoist] declaration is callable before it appears");
}

// Function Expression → NOT callable before initialization:
try {
  exprHoisted(); // ❌ ReferenceError / TypeError (depends on binding)
} catch (e) {
  console.log("[hoist] expression early call ->", e.toString());
}
const exprHoisted = function () {
  console.log("[hoist] expression is callable only after init");
};
exprHoisted();

// -------------------------------------------------------
// 10) Bonus: Arrow vs Normal function and 'this' in events
// -------------------------------------------------------
const obj = {
  id: 42,
  normal() { return this.id; },
  arrow: () => { try { return this.id; } catch { return "no this"; } } // 'this' is outer (likely window/undefined in strict)
};
console.log("[this] normal method ->", obj.normal());  // 42
console.log("[this] arrow method  ->", obj.arrow());   // undefined or window.id

// -------------------------------------------------------
// 11) Return a function (Function Expression in your screenshot)
// -------------------------------------------------------
const b2 = function (param1) {
  return function xyz() {
    // named function expression helps in stack traces
  };
};
console.log("[expr return] b2() returns:", b2() /* logs function xyz */);

// =======================================================
// TL;DR
// - Declarations are hoisted fully; expressions are not callable early.
// - Anonymous vs Named expressions: name helps recursion & debugging.
// - Params (placeholders) vs Arguments (actual values).
// - Functions are first-class: assign, pass, return.
// - Arrow functions: lexical this, no 'arguments', not constructors.
// - IIFE creates an immediate private scope.
// =======================================================
5