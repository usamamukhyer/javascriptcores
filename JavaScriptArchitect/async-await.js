// async function getData()
// {
//   return "Usama Mukhyer"
// }

// const data= getData();

// data.then((res)=>console.log(res));

// const p = new Promise((resolve,reject)=>
// {
//   resolve("Hello World")       
// })

// async function getData2()
// {
//   return p;
// }

// getData2().then((res)=>console.log(res));

//lets play with the promises resolvation with legacy and with the aync await


// Create first promise
const p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise 1 Resolved Value!!");
  }, 5000); // resolves after 10 seconds
});

// Create second promise
const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise 2 Resolved Value!!");
  }, 10000); // resolves after 5 seconds
});

// Async/Await example
// async function handlePromise() {
//   console.log("Hello World!!");

//   // Wait for first promise
//   const val1 = await p1;
//   console.log("JavaScript 1");
//   console.log(val1);

//   // Wait for second promise
//   const val2 = await p2;
//   console.log("avaScript 2");
//   console.log(val2);
// }

// handlePromise();

// afterSuspensation();
function afterSuspensation()
{
    setTimeout(() => {
        console.log("Hello this usama mukhyer");
        
    }, 0);

}



function handlePromiseByThen() {
  console.log("Hello World!!");

  // handle first promise
  p1.then((val1) => {
    console.log("JavaScript 1 then");
    console.log(val1);

    // handle second promise inside (so order matches async/await)
    p2.then((val2) => {
      console.log("JavaScript 2 then");
      console.log(val2);
    }).catch((err) => {
      console.log("Error in p2:", err);
    });

  }).catch((err) => {
    console.log("Error in p1:", err);
  });
}

handlePromiseByThen();

afterSuspensation();

