//1) setTimeout() – Ek Baar Baad Me Chalna
// ✔ Definition:
// setTimeout() koi function sirf ek baar run karta hai, specified time delay ke baad.

//syntax:-
       //setTimeout(function, delayInMilliseconds);

// console.log('start');
       
// setTimeout(() => {
//     console.log("Im visible afer 3sec")
    
// }, 3000);

// console.log("End");


// ✅ 2) setInterval() – Baar-Baar Chalna
// ✔ Definition:

// setInterval() ek function ko repeat karta hai, har specified time interval par.

//syntax:- setInterval(function, intervalInMilliseconds);

//clear interval used to stop the interval

// let count=1

// let timer = setInterval(() => {
//     console.log('count',count);
//     count++

//     if(count==6){
//         clearInterval(timer)
//     }
    
// }, 1000);  //count ek ek second bad print hoge par jab count 6 hojaye tab clearInteval usko stop karega

// let id= setTimeout(()=>{
//   console.log('This is not run bcz clearTimeout its here');
  
// },1000)

// clearTimeout(id)