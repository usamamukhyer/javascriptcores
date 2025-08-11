// function x() {
//   // x() Execution Context (EC)
//   // var i is function-scoped to x()
//   for (var i = 1; i <= 3; i++) {
//     function close(x) {
//       // close() EC
//       // x is a new parameter (local to each call)
//       console.log("Loop i =", i, "| Close's x =", x);

//       setTimeout(function timerCB() {
//         // timerCB EC
//         // Closures seen by timerCB (inner → outer):
//         // 1) Local (none)
//         // 2) close() scope  → { x: <copied value> }
//         // 3) x() scope      → { i: <shared var that ends at 4> }
//         // 4) Global scope
//         console.log("Timeout logs x =", x);
//         // (If we also logged i here, it would be 4 each time.)
//       }, x * 1000);
//     }
//     close(i); // passes a *copy* of the current i into parameter x
//   }
// }
// x();
let i=1
function withLet() {
  for ( let i = 1; i <= 3; i++) {
    setTimeout(function timerCB() {
      console.log("withLet:", i);
    }, i * 1000);
  }
}
withLet();