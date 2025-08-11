// 🌍 MEMORY CREATION PHASE (Hoisting happens here):
// During the memory allocation phase, 'a' is created in memory with value `undefined`.
// This is because 'var' variables are hoisted but not initialized until the execution phase.

var a; // In memory phase: a = undefined

// 1️⃣ First console.log
console.log(a); // Output: undefined
// Why? Because 'a' exists in memory but hasn't been assigned a value yet.

// 2️⃣ Assign a number to 'a'
a = 10; // Now 'a' is updated in memory to hold the value 10

// 3️⃣ Second console.log
console.log(a); // Output: 10
// Why? Because now 'a' holds the number 10.

// 4️⃣ Reassign a string to 'a'
a = "hello world"; // Now 'a' holds the string "hello world"

// 5️⃣ Third console.log
console.log(a); // Output: hello world
// Why? Because 'a' is now storing the latest assigned value, which is the string.


// 📌 Key Concepts Learned:
// --------------------------------
// 1. **Hoisting**: Variables declared with 'var' are moved to the top of their scope 
//    and initialized with 'undefined' during the memory creation phase.
// 2. **undefined vs not defined**:
//      - undefined: Variable is declared but not assigned a value yet.
//      - not defined: Variable is not declared anywhere in the accessible scope.
// 3. **Reassignment**: Variables declared with 'var' can be reassigned to values 
//    of different types (number, string, etc.).
// 4. **Execution Order**:
//      - Memory phase: var a → undefined
//      - Execution phase: assignments happen line-by-line and console.log reads the current value.
