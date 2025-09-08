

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

// function MyPromise(executorFn) {
//   let state = "pending";   // can be: "pending", "fulfilled"
//   let value;               // the result when resolved
//   let handler;             // the callback from .then

//   function resolve(result) {
//     state = "fulfilled";   // mark promise as done
//     value = result;        // save the result
//     if (handler) handler(value); // if .then is already set, run it
//   }

//   executorFn(resolve, () => {}); // run executor immediately (like real Promise)

//   return {
//     then: function(cb) {
//       handler = cb;             // save .then callback
//       if (state === "fulfilled") {
//         handler(value);         // if already resolved, call it now
//       }
//     }
//   };
// }


// let p = new MyPromise(function(resol, reject) {
//   console.log("Executor is running...");
//   resol("Task completed ✅");
// });

// p.then(function(result) {
//   console.log("Then received:", result);
// });



function MyPromise(executorFn) {
  let state = "pending";   // "pending" | "fulfilled"
  let value;               // resolved value
  let handlers = [];       // array of .then callbacks to run later

  // ---------------------------
  // Resolve function (provided to executor)
  // ---------------------------
  function resolve(result) {
    if (state !== "pending") return; // only resolve once

    state = "fulfilled";   // mark as fulfilled
    value = result;        // store result

    // Run all handlers waiting in the array
    handlers.forEach(h => h(value));
    handlers = []; // clear handlers after running
  }

  // ---------------------------
  // Run the executor immediately (like real Promise does)
  // executorFn(resolve, reject)
  // ---------------------------
  executorFn(resolve, () => {});

  // ---------------------------
  // Return an object with .then
  // ---------------------------
  return {
    then: function(cb) {
      // Return a NEW MyPromise for chaining
      return new MyPromise(function(resolve) {
        function handle(val) {
          // Run the callback passed into .then
          let result = cb(val);

          // Resolve the NEW promise with the callback result
          resolve(result);
        }

        if (state === "fulfilled") {
          // If already resolved → run immediately
          handle(value);
        } else {
          // If still pending → store handler for later
          handlers.push(handle);
        }
      });
    }
  };
}

let p = new MyPromise(function(resolve) {
  console.log("Executor is running...");
  setTimeout(() => resolve(10), 1000); // async resolve after 1s
});

p.then(function(num) {
  console.log("First then:", num);  // First then: 10
  return num * 2;
})
//.then(function(num) {
//   console.log("Second then:", num); // Second then: 20
//   return num + 5;
// }).then(function(num) {
//   console.log("Third then:", num);  // Third then: 25
// });
