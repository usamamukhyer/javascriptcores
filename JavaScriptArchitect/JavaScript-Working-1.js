// How JavaScript Works & Execution Context
// 🎯 Main Concepts Covered:
// How JavaScript Code Runs

// Execution Context

// Call Stack

// Memory Allocation and Code Execution Phase

// 🧠 How JavaScript Works Internally
// JavaScript is a synchronous, single-threaded language.
// This means:

// It executes one command at a time (line by line)

// Has only one call stack (execution context stack)

// 📦 Execution Context
// When a function is called, JavaScript creates an Execution Context (EC).

// There are two main types:

// Global Execution Context (GEC) – created by default

// Function Execution Context (FEC) – created every time a function is invoked

// Each EC has two phases:

// 1. Memory Creation Phase (Hoisting Phase)
// Variables are assigned undefined

// Functions are stored with their full definitions

// 2. Code Execution Phase
// Variables are assigned real values

// Functions are executed

// 🛠️ Example Code Walkthrough
// javascript
// Copy
// Edit
// var n = 2;

// function square(num) {
//   return num * num;
// }

// var result = square(n);
// console.log(result);
// Execution Flow:
// Global EC is created

// Memory Phase:

// n = undefined

// square = function object

// result = undefined

// Execution Phase:

// n = 2

// square(2) is called → new Function EC created

// Inside square: num = 2, return 4

// result = 4

// console.log(4)

// 📚 Call Stack (Execution Context Stack)
// JavaScript maintains a stack (LIFO) for execution contexts

// New ECs are pushed and popped as functions are called and completed

// Example Stack Flow:

// Global EC pushed

// square() called → Function EC pushed

// square() returns → Function EC popped

// Execution continues in Global EC