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

console.log("Start");         // 1 - Goes to Call Stack → Executes → Logs "Start"

setTimeout(() => {            // 2 - Call Stack sees setTimeout → sends to Web API via window
  console.log("Timeout");     // (This callback will run later)
}, 2000);

console.log("End");           // 3 - Back in Call Stack → Executes → Logs "End"


// JS Engine
// ┌─────────────────────────────┐
// │         Call Stack           │
// │ ┌─────────────────────────┐ │
// │ │      Your JS code       │ │
// │ └─────────────────────────┘ │
// └──────────────┬──────────────┘
//                │  (mediator)
//                ▼
//           window object
//                │
//                ▼
//      ┌─────────────────────┐
//      │       Web APIs       │   ← Provided by Browser, not JS
//      │  - setTimeout()      │   (Timer API)
//      │  - DOM APIs          │   (Document access & manipulation)
//      │  - fetch()           │   (HTTP requests)
//      │  - localStorage      │   (Browser storage)
//      │  - console           │   (Debug logging)
//      │  - location          │   (URL/location info)
//      └─────────────────────┘




console.log("Start");

// Step 0 — Global code begins
// [CS] [GEC]
// window → { console, setTimeout, fetch, ... }
// (Web APIs idle)

// Step 1 — console.log("Start") enters the stack
// [CS] [console.log]→[GEC]
//         │
//         ▼
//      window.console  (mediator)
//         │
//         ▼
//      Console (Web API) prints: Start

// Step 2 — return to global after print
// [CS] [GEC]
// (First line done; execution continues)



setTimeout(function cb() {
  console.log("Callback");
}, 5000);

// Step 1 — setTimeout() is called
// [CS] [setTimeout] → [GEC]
//         │
//         ▼
//      window.setTimeout  (mediator)
//         │
//         ▼
//    Web API: setTimeout registers cb with a 5000ms timer

// Step 2 — Timer starts in Web API land
// - The callback `cb` is stored in Web API’s timer section
// - Countdown: 5000ms
// - JS Call Stack is now free for other code

// Step 3 — setTimeout() returns immediately
// [CS] [GEC]  (continues with next line: console.log("End"))

// Here is the intresting thing and the thing is that oce the call back function
// is inside the webapi timer it need required the call stack to run that
// part so it will mean need some one who putted that code back to the 
// stack call stack (js engine)

console.log("End");



/* =========================================================
   setTimeout → Timer → Callback Queue → Event Loop → Call Stack
   (Continuation of the previous “delegation only” steps)
   We now show how the callback comes BACK and executes.

   CODE WE’RE EXPLAINING
   ---------------------
   console.log("Start");
   setTimeout(function cb(){ console.log("Callback"); }, 2000);
   console.log("End");
========================================================= */


/* Step 4 — Timer finishes inside Web API
   --------------------------------------
   The 2000ms countdown completes in the browser’s Timer service.
   The stored function `cb` is now enqueued in the *Callback Queue*.
*/
// Web APIs (Timer) :   [ 2000ms → done ]  → enqueue →  [Callback Queue: cb]
// Call Stack        :   [GEC] or (empty)
// Event Loop        :   watching…


/* Step 5 — Event Loop check
   -------------------------
   The Event Loop continuously asks:
     → Is the Call Stack empty?
     → If YES, move the first task from the Callback Queue to the Call Stack.
*/
// If Call Stack empty → move `cb`
// Callback Queue : [ cb ]  --(event loop)-->  Call Stack : [ cb ]


/* Step 6 — Callback runs on the Call Stack
   ----------------------------------------
   Now `cb` executes like any normal function frame.
   Inside cb: console.log("Callback") is synchronous.
*/
// Call Stack : [ cb ] → [ console.log ] → prints "Callback" → pop log → pop cb
// Output: Callback


/* Step 7 — After callback completes
   ---------------------------------
   The Call Stack is back to whatever was next (often empty if global finished).
*/
// Call Stack : (empty)
// Queues     : (may have more tasks later)

/* ⚠ Notes
   - `setTimeout` never pauses JS. JS handed the timer to Web APIs and kept going.
   - Only when the stack is empty can the Event Loop push queued callbacks.
   - This file shows the macrotask path (setTimeout). Promises/microtasks run
     in the Microtask Queue and have higher priority than the Callback Queue.
*/


// -------------------------------------------------------
// Minimal runnable demo (mirrors the steps):
// -------------------------------------------------------
console.log("Start");

setTimeout(function cb() {
  console.log("Callback"); // arrives after 2s when the stack is free
}, 2000);

console.log("End");




/* =========================================================
   EVENT LOOP — FULL FLOW (Call Stack ↔ window ↔ Web APIs)
   + Microtask vs Macrotask + Starvation notes
   =========================================================

LEGEND
[CS]   = Call Stack (JS engine)
GEC    = Global Execution Context
window = mediator/bridge to browser features
Web APIs = Browser features (NOT JavaScript): Timers, DOM, Network/Fetch, Storage, Console, Location
MTQ   = Microtask Queue   (Promises, queueMicrotask, MutationObserver)
TKQ   = Task/Macrotask Queue (setTimeout, DOM events, MessageChannel, etc.)
"·"   = empty

We use this small program to anchor the steps:

  console.log("Start");

  setTimeout(function cbT() {
    console.log("CB setTimeout");
  }, 1000);

  // Promise.resolve().then(...) is a safe stand-in for fetch().then(...)
  Promise.resolve().then(function cbF() {
    console.log("CB Promise (microtask)");
  });

  console.log("End");
*/


/* =========================================================
   1) BOOT / GLOBAL START
=========================================================

[CS] [GEC]
window → { setTimeout, document, fetch, localStorage, console, location, ... }
Web APIs → { Timers, DOM, Network/Fetch, Storage, Console, Location }
(Queues idle: MTQ ·, TKQ ·)
*/


/* =========================================================
   2) console.log("Start") — synchronous call
=========================================================

Step A
[CS] [console.log]→[GEC]
        │
        ▼
     window.console → Console Web API → print "Start"
Back:
[CS] [GEC]
Output: Start
*/
console.log("Start");


/* =========================================================
   3) setTimeout(cbT, 1000) — delegate to Timer Web API
=========================================================

Step A
[CS] [setTimeout]→[GEC]
        │
        ▼
     window.setTimeout → Web API: Timers
       - registers cbT with a 1000ms timer
       - returns immediately

Back:
[CS] [GEC]
(Countdown runs OUTSIDE the JS engine)

(When 1000ms completes:)
  Web API Timers → enqueue cbT into TKQ

Queues snapshot then:
  MTQ ·
  TKQ [ cbT ]
*/
setTimeout(function cbT() {
  console.log("CB setTimeout");
}, 1000);


/* =========================================================
   4) Promise.resolve().then(cbF) — microtask registration
=========================================================

Step A
[CS] [Promise.resolve]→[GEC]   // creates a resolved promise
Back:
[CS] [GEC]

Step B (reaction registration)
[CS] [.then(cbF)]→[GEC]
Back:
[CS] [GEC]

Because the promise is already resolved, cbF is enqueued as a MICROTASK:

Queues now (before stack empties):
  MTQ [ cbF ]
  TKQ [ cbT ]    ← will wait until MTQ is fully drained
*/
Promise.resolve().then(function cbF() {
  console.log("CB Promise (microtask)");
});


/* =========================================================
   5) console.log("End") — synchronous
=========================================================

[CS] [console.log]→[GEC] → Console prints "End"
Back:
[CS] [GEC]
Output: End
*/
console.log("End");


/* =========================================================
   6) EVENT LOOP TURN — what runs first?
=========================================================

Rule (browser):
 while (CS empty) {
   // 1) Drain ALL microtasks
   while (MTQ not empty) run next microtask;
   // 2) (render opportunity; rAF runs here before paint)
   // 3) Take ONE task from TKQ and run it
 }

After global code finishes, CS becomes empty → Event Loop kicks in:

- MTQ has [ cbF ] → run it fully
  [CS] [cbF] → console.log("CB Promise (microtask)")
  Output: "CB Promise (microtask)"
  MTQ becomes ·

- Now rAF/render opportunity (if needed)

- Then take ONE task from TKQ:
  TKQ has [ cbT ] → run it
  [CS] [cbT] → console.log("CB setTimeout")
  Output: "CB setTimeout"

Final visible order:
  Start
  End
  CB Promise (microtask)
  CB setTimeout
*/


/* =========================================================
   7) One-page text diagram of the full flow
=========================================================

             ┌──────────── JS Engine ────────────┐
             │             [CS]                   │
             └──────────────┬────────────────────┘
                            │
                            ▼
                       window object (bridge)
                            │
     ┌────────────── Web APIs (browser, not JS) ──────────────┐
     │  Timers     DOM      Network/Fetch     Storage Console │
     └───────┬───────────────┬──────────────────────┬─────────┘
             │               │                      │
     (1000ms Timer)      (fetch etc.)         (sync prints)
             │               │
             ▼               ▼
       TKQ (macrotasks)   MTQ (microtasks)
           [cbT]             [cbF]

Event Loop: drain MTQ completely → rAF/render → take 1 task from TKQ
*/


/* =========================================================
   8) Quick reference — what goes where?
=========================================================

MICROTASK QUEUE (high priority; drain fully each turn):
  - Promise then/catch/finally (and fetch().then(...))
  - queueMicrotask(fn)
  - MutationObserver

TASK/MACROTASK QUEUE (lower priority; 1 per turn):
  - setTimeout / setInterval
  - DOM events (click, input, etc.)
  - postMessage / MessageChannel
  - IndexedDB callbacks (browser I/O)
  - setImmediate (IE/Node)

Special:
  - requestAnimationFrame runs before paint (between microtasks and next macrotask)
  - In Node.js, process.nextTick has *even higher* priority than microtasks
*/


/* =========================================================
   9) Starvation demos (comment-in to show)
=========================================================

// A) Microtask starvation — keeps scheduling microtasks forever,
//    so macrotasks (like timers) and rendering can be delayed.
let mtCount = 0;
function microLoop() {
  if (++mtCount > 50) return;       // stop quickly for demo
  queueMicrotask(microLoop);        // or Promise.resolve().then(microLoop)
}
// queueMicrotask(microLoop);

// B) Heavy synchronous work blocks EVERYTHING until it finishes.
// setTimeout(() => console.log("timer fired"), 0);
// const t0 = performance.now();
// while (performance.now() - t0 < 2000) {}   // blocks for ~2s
// // "timer fired" prints only after the block ends.

*/


/* =========================================================
   10) Teaching checklist
========================================================
- Web APIs are NOT JavaScript — they live in the browser and are reached via window.
- JS (Call Stack) delegates async work to Web APIs; continues immediately.
- When async completes, callbacks are queued: Promises → MTQ, Timers/DOM → TKQ.
- Event Loop always drains MICROtasks first (fully), then rAF/render, then ONE macrotask.
- Promises (microtasks) therefore run before setTimeout(..., 0) (macrotask).
- Avoid starvation: don’t endlessly enqueue microtasks; split heavy sync work.
*/
