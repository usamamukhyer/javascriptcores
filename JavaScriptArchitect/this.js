console.log(this); // globalObject - window, global

// this inside a function
function x() {
  // the value depends on strict / non strict mode
  console.log(this);
}

// this inside non-strict mode - (this substitution)
// If the value of this keyword is undefined or null
// this keyword will be replaced with globalObject
// only in non strict mode
// this keyword value depends on how this is called (window)

x();
window.x();

// ========================================
// 1. "this" in Global Scope
// ========================================

console.log("Global this:", this); 
// In browser → Window object
// In Node (non-module file) → Global object
// Output (browser): Global this: Window {...}


// ========================================
// 2. "this" Inside a Normal Function
// ========================================

function normalFunc() {
  console.log("Inside normalFunc:", this);
}

normalFunc();
// In non-strict mode: "this" = global object (Window)
// In strict mode: "this" = undefined


// ========================================
// 3. "this" as a Method of an Object
// ========================================

const obj = {
  name: "Usama",
  showName: function() {
    console.log("obj.showName → this:", this);
    console.log("obj.showName → this.name:", this.name);
  }
};

obj.showName();
// "this" points to obj itself
// Output: {name: "Usama", showName: f} and "Usama"


// ========================================
// 4. Arrow Function inside an Object
// ========================================

const obj2 = {
  name: "Usama",
  showName: () => {
    console.log("obj2.showName (arrow) → this:", this);
    console.log("obj2.showName (arrow) → this.name:", this?.name);
  }
};

obj2.showName();
// Arrow functions do not have their own "this"
// They inherit it from surrounding scope (here = global)
// Output: Window {...}, undefined


// ========================================
// 5. Arrow Function inside a Normal Function
// ========================================

function outer() {
  console.log("outer() → this:", this);

  const inner = () => {
    console.log("inner() arrow inherits this:", this);
  };

  inner();
}

outer.call({x: 100});
// outer is called with {x: 100} as "this"
// arrow function inner inherits outer's "this"
// Output: {x: 100}, {x: 100}


// ========================================
// 6. call(), apply(), bind()
// ========================================

function greet(greeting, punctuation) {
  console.log(greeting, this.name, punctuation);
}

greet.call({name: "Usama"}, "Hello", "!"); 
// call → passes args individually
// Output: Hello Usama !

greet.apply({name: "Ali"}, ["Hi", "!!"]); 
// apply → passes args as an array
// Output: Hi Ali !!

const boundGreet = greet.bind({name: "Ahmed"}, "Hey");
boundGreet("?"); 
// bind → creates new function with fixed "this"
// Output: Hey Ahmed ?


// ========================================
// 7. Summary
// ========================================
// - Global scope → global object
// - Normal function → global (non-strict) OR undefined (strict)
// - Object method → object itself
// - Arrow function → inherits from lexical parent
// - call / apply / bind → manually control "this"
