// 🔄 MEMORY ALLOCATION PHASE (before code executes):
// JS engine sets up memory for variables (as undefined) and functions (entire function).

// Global Memory at this point:
// x: undefined
// a: function reference
// b: function reference

var x = 1;  // 🌐 Global variable 'x' is initialized with value 1.

// 🚀 EXECUTION CONTEXT: Global Execution Context (GEC) is created.
// GEC is pushed to the Call Stack.

// Now memory looks like:
// x: 1
// a: function a() {...}
// b: function b() {...}

// 📞 Function Call: a()
// A new Execution Context is created for function 'a' and pushed onto the Call Stack.

function a() {
    // 🔄 MEMORY CREATION FOR FUNCTION a:
    // Local Memory of a():
    // x: undefined

    var x = 10;  // 🧠 Local variable 'x' in function a — this shadows the global x.

    // 💬 OUTPUT:
    console.log(x);  // Logs 10 (local x)
}

// ✅ Execution Context of 'a' gets popped off the Call Stack after execution.


// 📞 Function Call: b()
// A new Execution Context is created for function 'b' and pushed onto the Call Stack.

function b() {
    // 🔄 MEMORY CREATION FOR FUNCTION b:
    // Local Memory of b():
    // x: undefined

    var x = 100;  // 🧠 Local variable 'x' in function b — again, this shadows the global x.

    // 💬 OUTPUT:
    console.log(x);  // Logs 100 (local x)
}

// ✅ Execution Context of 'b' gets popped off the Call Stack after execution.

a(); // 👈 Function a is called — creates its own execution context.
b(); // 👈 Function b is called — creates a separate execution context.

console.log(x); // 💬 Logs the global 'x' which is still 1.

