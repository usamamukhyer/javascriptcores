/* =========================================================
   JAVASCRIPT ENGINE — PARSING ONLY
   From source code → TOKENS → AST (+ early errors)
   (No compilation/execution here.)
=========================================================

FLOW (parsing phase)
--------------------
Source (text)
  │
  ▼
[Lexer / Tokenizer]     → TOKENS
  │                          e.g. [function][add][(][a][,][b][)]
  ▼
[Syntax Parser]         → AST (Abstract Syntax Tree)
  │                          Program → FunctionDeclaration → …
  ▼
[Early-error checks + scope info recorded]
  └─> hand off to the next phase (not covered)


1) LEXING / TOKENIZATION
------------------------
- Reads raw characters and groups them into TOKENS:
  identifiers, keywords, numbers, strings, punctuators, template parts, regex.
- Whitespace/comments mostly ignored (used only to separate tokens).
- Example:
    function add(a, b) { return a + b }
  Tokens (rough):
    [function][add][(][a][,][b][)][{][return][a][+][b][}]

2) SYNTAX PARSING → AST
-----------------------
- Consumes the token stream using the ECMAScript grammar.
- Builds the AST (tree of nodes describing program structure).

  Tiny ASCII AST (simplified):
    Program
    ├─ FunctionDeclaration "add"
    │   ├─ params: [Identifier "a", Identifier "b"]
    │   └─ body:
    │       └─ ReturnStatement
    │           └─ BinaryExpression (+)
    │               ├─ Identifier "a"
    │               └─ Identifier "b"
    └─ VariableDeclaration (const x = CallExpression add(1,2))

- Parser does *not* execute code; it just shapes the tree.

3) EARLY ERRORS (at parse time)
-------------------------------
- Syntax errors: missing )/}/, invalid tokens, bad regex, etc.
- Early semantic errors specified by the spec, e.g.:
  • duplicate parameters in strict mode
  • let/const/class redeclaration in the same scope
  • return outside a function
  • break/continue outside loop/switch
- If found → parsing halts → SyntaxError thrown (before any code runs).

4) DIRECTIVES / SOURCE TYPE THAT AFFECT PARSING
-----------------------------------------------
- 'use strict' at the top of a script/function changes grammar & early errors.
- ES modules are always strict.
- Automatic Semicolon Insertion (ASI) is handled by the parser based on rules.
  Example pitfall:
    function f(){ return
      { value: 1 }
    }
  Parser inserts a semicolon after `return` → returns undefined.

5) SCOPE INFO RECORDED DURING PARSING
-------------------------------------
- The parser notes where bindings are declared:
  • var/function → function or global scope
  • let/const/class/import → block/module scope
- This metadata will be used by later phases (hoisting layout, TDZ), but
  that’s beyond parsing.

==========================================================
MINI DEMO (parsing-visible behavior = early SyntaxError)
==========================================================
*/

function add(a, b) { return a + b }
const x = add(1, 2);
console.log("x =", x); // 3

// Try uncommenting one of these to see the parser fail early:
//
// function bad(a, a) { 'use strict'; } // duplicate params in strict
// { let y; let y; }                     // redeclaration
// return 1;                             // return at top level (script)

/* =========================================================
ONE-PAGE DIAGRAM (parsing only)

  CODE (text)
    │
    ▼
  [Lexer]  ──► TOKENS
    │
    ▼
  [Syntax Parser] ──► AST
    │
    ▼
  [Early Errors + Scope Notes]
    │
    └─► (next phase… not in this file)
========================================================= */





























/* =======================================================================
   HOW A JS ENGINE (V8) RUNS YOUR CODE — INTERPRETER + COMPILER + GC
   =======================================================================

   This file is a *teaching doc*. It answers:

   1) If the interpreter already makes bytecode, why do we still need a compiler?
   2) Does the compiler make *another* bytecode? (No — it makes native code.)
   3) What are inline caching, copy-elision, and mark-and-sweep (with examples)?
   4) Where do JIT (Ignition + TurboFan), the heap, and GC fit in?

   ───────────────────────── 30-second big picture ─────────────────────────
   Source → PARSER → AST
                 │
                 ▼
           Ignition (INTERPRETER)
            • makes BYTECODE from the AST
            • starts running immediately
            • records TYPE FEEDBACK while running
                 │
                 ▼
          TurboFan (OPTIMIZING COMPILER)
            • takes *hot* functions + type feedback
            • emits OPTIMIZED MACHINE CODE (not bytecode)
            • may DEOPT back to bytecode if assumptions break
                 │
                 ▼
          Execution on native code  +  GC cleans the heap
   ----------------------------------------------------------------------- */


/* =========================================================================
   1) Why a COMPILER if we already have BYTECODE from the INTERPRETER?
   --------------------------------------------------------------------
   • Bytecode executes fast enough to start immediately (great startup).
   • But JS is dynamic; after the interpreter *observes* stable types
     (e.g., "this property is always a number"), a compiler can generate
     *specialized* machine code that is much faster than generic bytecode.

   So: INTERPRETER = fast startup + gathers facts
       COMPILER    = fast steady-state using those facts
   ========================================================================= */


/* =========================================================================
   2) Does the compiler produce *another bytecode*?
   -----------------------------------------------
   NO. In V8:
     • Ignition produces BYTECODE.
     • TurboFan produces NATIVE MACHINE CODE for your CPU.
   If speculation fails (types change), V8 DEOPTIMIZES → falls back to the
   safe BYTECODE until it can re-optimize.
   ========================================================================= */


/* =========================================================================
   3) Dotted flow (runtime)
   -----------------------
   CODE (text)
     │
     ▼
   [Parser] → AST
     │
     ▼
   [Ignition] → BYTECODE → run + collect type feedback
     │                         (prop types, monomorphic call sites, etc.)
     ▼
   (hot function?) ── Yes ──► [TurboFan] → OPTIMIZED MACHINE CODE → run
                       │
                       └───── No ──► keep running bytecode
   (assumption fails?) ──► DEOPT back to bytecode
   GC runs concurrently/incrementally to free unused heap memory
   ========================================================================= */


/* =========================================================================
   4) Optimization concepts with small, runnable examples
   ========================================================================= */

/* -------------------------
   4a) INLINE CACHING (IC)
   -------------------------
   • Property access like o.x requires looking up "x" on the object’s shape
     (hidden class / map). Doing that repeatedly is expensive.
   • V8 attaches a tiny cache at the call site: if the object’s shape is the
     same as last time(s), it skips the full lookup and reads directly.

   States you may hear:
     - monomorphic: same shape every time        (fastest)
     - polymorphic: a few different shapes       (still fast)
     - megamorphic: many shapes                  (slowest; IC disabled)

   Demo: stabilize the shape by using the same structure every time.
*/

function makePoint(x, y) {
  return { x, y };          // same property order/shape each time
}

function sumPoints(points) {
  let s = 0;
  for (let i = 0; i < points.length; i++) {
    // IC at this access can become monomorphic if all elements share a shape
    s += points[i].x;       // cached property access
  }
  return s;
}

const arr1 = Array.from({ length: 5_000 }, (_, i) => makePoint(i, i));
console.time("IC: monomorphic");
sumPoints(arr1);
console.timeEnd("IC: monomorphic");

// Break the IC by inserting a different shape (e.g., missing x or extra prop)
const weird = { x: 1, y: 2, z: 3 };  // different hidden class
const arr2 = arr1.slice();
arr2[100] = weird;                   // now the site can become polymorphic
console.time("IC: polymorphic");
sumPoints(arr2);
console.timeEnd("IC: polymorphic");

/* Teaching note:
   On many machines you’ll still see both times similar because the loops
   are small; the point is: *stable shapes = better IC = easier optimizing*.
*/


/* -------------------------
   4b) COPY ELISION (allocation sinking / avoiding temporaries)
   -------------------------
   • Engines try to avoid creating short-lived intermediate objects/strings.
   • Through escape analysis, V8 can keep a value in registers or stack
     and *elide* (skip) the heap allocation.

   Example pattern: chaining with short-lived objects. Engines may keep the
   temporaries on stack and not allocate full objects on the heap.
*/

function lengthOfConcat(a, b, c) {
  // Several engines use "rope strings" or allocate-sinking to avoid
  // constructing each intermediate string fully on the heap.
  return (a + b + c).length;
}
console.log("copy-elision demo:", lengthOfConcat("ab", "cd", "ef")); // 6

/* Another example where engines may elide:
   let p = {x: 1, y: 2};
   return p.x + p.y;
   If 'p' doesn’t escape the function, an optimizer can avoid allocating
   the object and keep x/y in registers.
*/


/* -------------------------
   4c) MARK-AND-SWEEP (garbage collection concept)
   -------------------------
   • The heap is a graph: roots (globals, current stack frames) point to
     objects, which point to other objects.
   • MARK: starting at the roots, GC *marks* reachable objects.
   • SWEEP: anything unmarked is unreachable → reclaim its memory.
   • V8 also uses: MARK-COMPACT (to defragment old space), and a copying
     scavenger for the young generation.

   You can *observe* GC only indirectly (no forced demo in browsers). The
   code below simply allocates many objects to make the concept discussable.
*/

function allocateALot() {
  const junk = [];
  for (let i = 0; i < 50_000; i++) {
    junk.push({ i, buf: new Array(10).fill(i) });
  }
  // After this function returns, 'junk' becomes unreachable → eligible for GC.
}
allocateALot();
// (Eventually the GC will mark unreachable objects and sweep/compact them.)
// In Chrome, open Performance panel and record to see GC activity bars.


/* =========================================================================
   5) FAQ — fast answers for lecture
   =========================================================================
   Q1: If the interpreter makes bytecode, why the compiler?
       A: Interpreter = instant start + collects type info.
          Compiler = uses that info to emit specialized native code.
          Together (tiered JIT) you get fast startup *and* fast steady-state.

   Q2: Does the compiler output another bytecode?
       A: No — the optimizing compiler (TurboFan) outputs *machine code*.
          If assumptions change, V8 deopts back to bytecode and may re-optimize.

   Q3: What GC does V8 use?
       A: Generational, concurrent, incremental pipeline (“Orinoco”):
          • Young gen: copying scavenger (semi-space)
          • Old gen: mark-and-sweep + mark-compact
          • Parallel & concurrent marking to reduce pauses

   Q4: What is inline caching?
       A: A small cache at the call site (e.g., for o.x) that remembers the
          object shape and the field offset. Stable shapes → monomorphic IC →
          very fast property access and better optimization.

   Q5: What is copy elision?
       A: Optimizations (allocation sinking, escape analysis, ropes) that avoid
          allocating short-lived temporaries; values stay in registers/stack.

   Q6: What is deoptimization?
       A: When runtime facts break the compiler’s assumptions (e.g., a property
          changes type/shape), V8 jumps from optimized native code back to the
          safe bytecode path, then may re-optimize later.
   ========================================================================= */


/* =========================================================================
   6) One-page summary diagram (ASCII)
   =========================================================================
   Source
     │
     ▼
   Parse → AST
     │
     ▼
   Ignition (Interpreter)
     └─ makes BYTECODE, executes now, records type feedback
          │
          ├─ hot? yes → TurboFan (Optimizing Compiler) → MACHINE CODE → run
          │
          └─ hot? no  → keep running bytecode
   GC (young: copying; old: mark-sweep/compact) cleans the HEAP concurrently.
   ========================================================================= */
