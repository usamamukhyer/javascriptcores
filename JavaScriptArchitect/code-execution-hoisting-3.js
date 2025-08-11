
/*
🔥 What is Hoisting?
----------------------
Hoisting is a mechanism where:
- Variable declarations (not initializations) are moved to the top of their scope.
- Function declarations are hoisted entirely.

🚨 Variables declared with `var` are hoisted and initialized with `undefined`.
🚨 Function declarations are hoisted along with their body.
🚨 Function expressions and arrow functions are hoisted like variables, not like full functions.
*/

/******************************************************
 * 🔄 Execution Context and Scope During Runtime
 ******************************************************/

/*
💡 Every time a function is invoked, a new Execution Context is created.

An Execution Context has two phases:
1. Memory Creation Phase
   - Variables declared with `var` are hoisted (set to undefined).
   - Function declarations are hoisted (function body is stored).
2. Code Execution Phase
   - Code is executed line-by-line.
   - Values are assigned and functions are called.

📌 Each function gets its own Execution Context.
   - Context is pushed to the Call Stack.
   - When function finishes, it’s popped from the stack.
*/

// ---------------------- Example -----------------------

console.log(x); // undefined (because of hoisting)
getName();      // ✅ prints the function body (function hoisted)

var x = 7;

function getName() {
    console.log("🚀 Inside getName(): Function Execution Context created!");
}

getName(); // Call again

/*
🧠 Behind the scenes:
1. Global Execution Context created.
2. In Memory Phase:
   - var x → undefined
   - getName → function()

3. In Execution Phase:
   - console.log(x) → prints undefined
   - getName() → New Execution Context for getName()
     - Memory Phase: nothing extra
     - Execution Phase: console.log runs
4. After getName finishes, its Execution Context is popped.
*/

// ---------------------- Function Expression -----------------------

try {
    getMessage(); // ❌ Error: getMessage is not a function
} catch (e) {
    console.error("❌", e.message);
}

var getMessage = function () {
    console.log("Message from function expression");
};

/*
Here:
- getMessage is hoisted like a var → initialized as undefined.
- So calling it before definition causes an error.
*/

// ---------------------- Summary -----------------------

/*
✅ Function Declarations → Fully hoisted
❌ Function Expressions → Hoisted as undefined
❌ Arrow Functions → Same as Function Expressions

🧱 Each function call creates a new Execution Context with:
   - Memory Phase
   - Code Execution Phase
   - Local variable environment
   - Link to its outer scope
*/
