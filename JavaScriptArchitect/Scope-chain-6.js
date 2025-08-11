// =============================
// 🔍 UNDERSTANDING SCOPE CHAIN & LEXICAL ENVIRONMENT
// =============================

// Step 1: MEMORY CREATION PHASE in the Global Execution Context (GEC)
// --------------------------------------------------------------------
// Before execution starts, JS allocates memory for variables & functions.
// In Global Memory:
//   a: function reference
// console.log not executed yet.

function a() {
    // Step 3: MEMORY CREATION PHASE in 'a' Execution Context
    // ------------------------------------------------------
    // Local Memory of a():
    //   b: undefined
    //   c: function reference (defined inside a)

    var b = 10; // Execution phase → b is assigned 10.

    c(); // Function call → creates Execution Context for 'c'

    function c() {
        // Step 4: MEMORY CREATION PHASE in 'c' Execution Context
        // ------------------------------------------------------
        // Local Memory of c():
        // (no variables declared here)

        // Here, c() has access to:
        // - Its own local variables (none in this case)
        // - Variables from a() (lexical parent scope)
        // - Variables from global scope
        console.log(b); // Accesses b from a() due to Lexical Scope
    }
}

// Step 2: EXECUTION PHASE in GEC
// ------------------------------
// Function 'a' is called here → pushes new Execution Context for a().
a();

// Step 5: console.log after a() execution
// ---------------------------------------
// At this point, 'b' and 'c' do not exist in global scope, so trying to log them here would cause error.
console.log("Global execution done");


// ==============================
// 📌 CALL STACK DURING EXECUTION
// ==============================
//
// 1. Start → [ GEC ]
// 2. a() call → [ aEC, GEC ]
// 3. c() call → [ cEC, aEC, GEC ]
// 4. c() finishes → pop cEC → [ aEC, GEC ]
// 5. a() finishes → pop aEC → [ GEC ]
// 6. Global execution finishes → empty stack
//
//
// ==============================
// 📌 SCOPE CHAIN
// ==============================
// Scope chain determines how JS looks for variables:
// - Inside c(): if variable not found, JS checks a()'s scope.
// - If not found in a(), JS checks GEC scope.
// - If not found in GEC, ReferenceError.
//
// ==============================
// 📌 LEXICAL ENVIRONMENT
// ==============================
// Definition:
// A Lexical Environment is the combination of:
//   1. The local memory of the current execution context.
//   2. The lexical reference (link) to its outer environment (parent scope).
//
// Lexical means "where it is written in the code" — the physical location of functions 
// and blocks in the code decides their scope chain.
// 
// Example in this code:
// - Function c() is physically written inside function a().
// - Therefore, c()'s Lexical Environment has access to a()'s variables (like b).
// - This connection is set during the memory creation phase (compile time), not during runtime.
//
