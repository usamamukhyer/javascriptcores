// ============================================
//  let & const in JavaScript + Temporal Dead Zone
// ============================================

// 💡 MEMORY CREATION PHASE (Hoisting behavior):
// ----------------------------------------------
// - Variables declared with var → hoisted & initialized with undefined.
// - Variables declared with let & const → hoisted but NOT initialized.
//   They stay in a "Temporal Dead Zone" (TDZ) from the start of their scope
//   until the line of initialization is reached in code execution.
//
// - Accessing a let/const variable before initialization → ReferenceError
//   (NOT undefined, but an error)


// =======================
// Example from the video:
// =======================

console.log(a); // ❌ ReferenceError: Cannot access 'a' before initialization
// Why? 'a' is in TDZ here.

let a = 1900; // ✅ Now 'a' gets initialized in memory.
// TDZ for 'a' ends here.

const b = 100; // ✅ const must be initialized at the time of declaration.
// TDZ for 'b' ends here.

a = 10; // ✅ Reassign allowed for let.
console.log(a); // Logs: 10


// ===============================
// 📌 KEY NOTES FROM THE VIDEO:
// ===============================

// 1️⃣ let vs var
// --------------------------------
// var → function-scoped, hoisted & initialized to undefined.
// let → block-scoped, hoisted but in TDZ until initialized.


// ===============================
// 📌 Function Scope vs Block Scope
// ===============================

// 🔹 Function Scope:
// -----------------
// A variable is accessible anywhere inside the function in which it is declared.
// `var` is function-scoped (ignores block `{}` unless it's a function).

function testFunctionScope() {
    var funcVar = "I am function scoped";
    console.log(funcVar); // ✅ Works inside function
}
testFunctionScope();
// console.log(funcVar); // ❌ ReferenceError → funcVar is not accessible outside the function


// 🔹 Block Scope:
// -----------------
// A variable is only accessible inside the block `{}` in which it is declared.
// `let` and `const` are block-scoped, but `var` ignores block scope.

{
    var blockVar = "I am declared with var inside a block";
    let blockLet = "I am block-scoped (let)";
    const blockConst = "I am block-scoped (const)";

    console.log(blockVar);   // ✅ Works (var ignores block boundaries)
    console.log(blockLet);   // ✅ Works
    console.log(blockConst); // ✅ Works
}

console.log(blockVar);   // ✅ Still works — var is function/global scoped
// console.log(blockLet); // ❌ ReferenceError — let is block-scoped
// console.log(blockConst); // ❌ ReferenceError — const is block-scoped


// ===============================
// 2️⃣ const
// ------------------------------
// - const behaves like let in terms of scope & TDZ.
// - Difference: const must be initialized at declaration.
// - You cannot reassign a const variable.

const pi = 3.14;
// pi = 3.15; // ❌ TypeError: Assignment to constant variable.


// ===============================
// 3️⃣ Temporal Dead Zone (TDZ):
// ------------------------------
// - The time between the start of scope and the variable's initialization.
// - During TDZ, accessing the variable throws a ReferenceError.
// - This prevents accidental use of uninitialized variables.

{
    // TDZ for 'y' starts
    // console.log(y); // ❌ ReferenceError
    let y = 20;       // TDZ ends
    console.log(y);   // ✅ 20
}


// ===============================
// 4️⃣ Hoisting Recap:
// ------------------------------
// - var → hoisted & initialized to undefined
// - let & const → hoisted but not initialized (TDZ applies)
// - function declarations → hoisted with full definition


// ===============================
// 📌 SUMMARY TABLE:
// ===============================
//
//   Keyword  | Scope         | Hoisted | Initialized Before Execution | TDZ? | Reassign? | Must Init at Decl?
//   ---------|--------------|---------|------------------------------|------|-----------|-------------------
//   var      | Function      | Yes     | Yes (undefined)              | No   | Yes       | No
//   let      | Block         | Yes     | No                           | Yes  | Yes       | No
//   const    | Block         | Yes     | No                           | Yes  | No        | Yes
//
