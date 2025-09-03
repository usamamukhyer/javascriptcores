

// const GITHUB_API = "https://api.github.com/users/akshaymarch7";

// const user = fetch(GITHUB_API);

// console.log(user); // Promise { <pending> }`
// user.then((data) => {
//   console.log(data.body);    
// });


// let p = new Promise(function(resolve, reject) {
//   // This runs immediately when the Promise is created
//   let success = true;

//   if (success) {
//     resolve("Task completed ✅");
//   } else {
//     reject("Something went wrong ❌");
//   }
// });

// p.then(function(result) {
//   console.log("Then received:", result);
// }).catch(function(error) {
//   console.log("Catch received:", error);
// });



// function MyPromise(executorFn) {
//   function resolve(value) {
//     console.log("RESOLVED with:", value);
//   }
//   function reject(reason) {
//     console.log("REJECTED with:", reason);
//   }

//   // Magic line: executor is called automatically
//   executorFn(resolve, reject);
// }

// // Now test it
// let p = new MyPromise(function(resolve, reject) {
//   console.log("Executor running automatically");
//   resolve("Task completed ✅");
// });

function MyPromise(executorFn) {
  let state = "pending";   // can be: "pending", "fulfilled"
  let value;               // the result when resolved
  let handler;             // the callback from .then

  function resolve(result) {
    state = "fulfilled";   // mark promise as done
    value = result;        // save the result
    if (handler) handler(value); // if .then is already set, run it
  }

  executorFn(resolve, () => {}); // run executor immediately (like real Promise)

  return {
    then: function(cb) {
      handler = cb;             // save .then callback
      if (state === "fulfilled") {
        handler(value);         // if already resolved, call it now
      }
    }
  };
}


let p = new MyPromise(function(resolve, reject) {
  console.log("Executor is running...");
  resolve("Task completed ✅");
});

p.then(function(result) {
  console.log("Then received:", result);
});

