// ==================================================
// BLOCK SCOPE, SHADOWING & LEXICAL SCOPE in JavaScript
// ==================================================

// 📌 1. Block Scope Recap:
// ----------------------------------
// - let and const → block-scoped (exist only inside {} block).
// - var → function-scoped (ignores block {}, unless it's a function).

let b = 100; // 🌐 Global 'b'

{
    var a = 10;        // function/global scoped
    let b = 20;        // block-scoped → shadows global 'b'
    const c = 30;      // block-scoped

    console.log(a); // 10 (var a is accessible here)
    console.log(b); // 20 (block b shadows global b)
    console.log(c); // 30 (only inside this block)
}

console.log(a); // 10 (var a leaked out of block)
console.log(b); // 100 (global b, block b is gone)
// console.log(c); // ❌ ReferenceError — c is block-scoped


// ==================================================
// 📌 2. Shadowing (General):
// ----------------------------------
// Shadowing = a variable in an inner scope has the same name as a variable in an outer scope.
// The inner one hides the outer one within its scope.

let name = "Global";

{
    let name = "Block"; // block-level variable shadows global
    console.log(name); // "Block"
}
console.log(name); // "Global"


// ==================================================
// 📌 3. Shadowing in Functions:
let food = "Pizza";

function eat() {
    let food = "Burger"; // shadows global food
    console.log(food);   // "Burger"
}
eat();
console.log(food); // "Pizza"


// ==================================================
// 📌 4. Shadowing var vs let/const:
// ----------------------------------
// var ignores block scope, so it can override outer variables.

var drink = "Water";

{
    var drink = "Juice"; // overrides global var
    console.log(drink);  // "Juice"
}
console.log(drink); // "Juice"


// ==================================================
// 📌 5. Function Scope + Shadowing Example:
let fruit = "Apple";

function shop() {
    var price = 100;
    let fruit = "Banana"; // shadows global fruit

    {
        let fruit = "Mango"; // shadows 'Banana' in this block
        console.log(fruit); // "Mango"
    }

    console.log(fruit); // "Banana"
}
shop();
console.log(fruit); // "Apple"


// ==================================================
// 📌 6. Illegal Shadowing Rules:
// ----------------------------------
// You CANNOT shadow a let/const variable with var in the same scope.

let x = 10;
// var x = 20; // ❌ SyntaxError

var y = 10;
// let y = 20; // ❌ SyntaxError

// ✅ Allowed shadowing (different scope):
var z = 10;
{
    let z = 20; // block variable shadows global var
    console.log(z); // 20
}
console.log(z); // 10


// ==================================================
// 📌 7. Overriding Values in Shadowed Variables:
let color = "Red";

{
    let color = "Blue"; // new variable in block
    color = "Green";    // modifies block variable
    console.log(color); // "Green"
}
console.log(color); // "Red"


// ==================================================
// 📌 8. Global let variable — Reassignment vs Shadowing
// ==================================================

// 1️⃣ Reassigning global let in a block → updates global
let user = "usama";
{
    user = "ali"; // updates global variable
}
console.log(user); // "ali"

// 2️⃣ Shadowing global let in a block → separate variable
let country = "Pakistan";
{
    let country = "UAE"; // block-scoped variable
    console.log(country); // "UAE"
}
console.log(country); // "Pakistan"

// 3️⃣ Reassigning global let in a function → updates global
let lang = "JavaScript";
function changeLang() {
    lang = "TypeScript";
}
changeLang();
console.log(lang); // "TypeScript"

// 4️⃣ Shadowing global let in a function → separate variable
let city = "Lahore";
function changeCity() {
    let city = "Karachi";
    console.log(city); // "Karachi"
}
changeCity();
console.log(city); // "Lahore"


// ==================================================
// 📌 9. Var shadowing let & const
// ==================================================
// ❌ Illegal: var cannot redeclare let/const in same scope
let p = 10;
// var p = 20; // SyntaxError

const q = 30;
// var q = 40; // SyntaxError

// ✅ Allowed if different scope:
let m = 50;
function test1() {
    var m = 60; // This is a new 'm' inside function scope, legal
    console.log(m); // 60
}
test1();
console.log(m); // 50


// ==================================================
// 📌 10. Lexical Scope — Why Shadowing Works
// ==================================================
// Lexical scope means: variable accessibility is decided by
// where the code is physically written (lexical position).

let outerVar = "I am global";

function outer() {
    let outerVar = "I am outer's local";

    function inner() {
        console.log(outerVar); // Looks up in outer's scope → "I am outer's local"
    }

    inner();
}
outer();

// Shadowing here just means inner scope variable takes priority over outer scope variable with same name.


// ==================================================
// 📌 11. Summary Table for Shadowing & Reassignment:
// ==================================================
//
// Outer var   | Inner var   | Same Scope? | Allowed?     | Result
// ------------|-------------|-------------|--------------|----------------------------
// let         | No redeclare| N/A         | ✅           | Outer variable reassigned
// let         | let/const   | No          | ✅           | Shadows outer
// var         | No redeclare| N/A         | ✅           | Outer variable reassigned
// var         | var         | Yes         | ✅           | Overrides outer var
// let/const   | var         | Yes         | ❌           | SyntaxError
// var         | let/const   | No          | ✅           | Shadows outer in block
