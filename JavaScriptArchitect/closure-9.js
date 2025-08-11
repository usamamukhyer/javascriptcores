// ==================================================
// CLOSURES in JavaScript
// ==================================================
//
// A closure is created when a function remembers and can access
// variables from its lexical scope even after the outer function
// has finished executing.

function x() {
    // Step 1: MEMORY CREATION PHASE inside x()
    // -----------------------------------------
    // Local variable 'a' is stored in memory for this execution context.
    var a = 7;

    // Step 2: Declare function y inside x()
    // -----------------------------------------
    // y() forms a closure over the variable 'a' because it's defined
    // inside x() and has access to x()'s scope chain.
    function y() {
        // y() will look for 'a' in its own scope first.
        // If not found, it will go up the scope chain to find 'a' in x().
        console.log(a);
    }

    // Step 3: Return the function y (not calling it here)
    // -----------------------------------------
    // Instead of running y(), we return the function object itself.
    // Along with the function, the closure (hidden reference to 'a') is also returned.
    return y;
}

// Step 4: Call x() and store the returned function in 'z'
var z = x(); 
// At this point:
// - x() has finished execution.
// - Normally, local variables (like 'a') are removed from memory.
// - BUT because y() was returned, and it still references 'a',
//   JavaScript keeps 'a' alive inside the closure's scope.

// Step 5: What is z?
console.log(z);
// Output: function y() { console.log(a); }
// Because z holds the returned function definition from x().

// Step 6: Actually invoke the returned function
z(); // Output: 7
// Why does this still work?
// Even though x() has finished, 'a' is preserved in memory
// due to the closure created when y() was defined.

// ==================================================
// 📌 Key Notes:
// ==================================================
// 1️⃣ Lexical Scope:
//    - Scope is determined by where the function is physically written in code.
//    - y() is inside x(), so it gets access to x()'s variables.
//
// 2️⃣ Closure:
//    - When we return y(), it carries its lexical environment with it.
//    - This allows y() to still access 'a' even after x() finishes.
//
// 3️⃣ Practical Uses:
//    - Data privacy (simulate private variables).
//    - Function factories.
//    - Event handlers and callbacks.
//    - Maintaining state between function calls.
