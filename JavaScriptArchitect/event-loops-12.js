function a() {
  console.log("a");
}
a();
console.log("End");

// Step 0  (before execution)
// ┌─ Call Stack ─┐
// │   (empty)    │
// └──────────────┘


// Step 1  (global code starts → GEC pushed)
// ┌─ Call Stack ─┐
// │    GEC       │
// └──────────────┘


// Step 2  (a() is called → aEC pushed on top)
// ┌─ Call Stack ─┐
// │    aEC       │  ← executing console.log("a")
// │    GEC       │
// └──────────────┘
//  output: a


// Step 3  (a() returns → aEC popped)
// ┌─ Call Stack ─┐
// │    GEC       │  ← next line: console.log("End")
// └──────────────┘
//  output: End


// Step 4  (global code finishes → GEC popped)
// ┌─ Call Stack ─┐
// │   (empty)    │
// └──────────────┘