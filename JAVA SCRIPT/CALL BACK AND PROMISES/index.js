

//Async action

// console.log("harry is a hacker")
// console.log("rohan is a hacker")
//  setInterval(() => {
//     console.log("hey im am inside the timeout")
//  }, 2000);

//  console.log("manohar is a hacker")

// setInterval(() => {
//      console.log("the end")
    
// }, 1000);

// console.log("welcome")


//Callback functiions
const Callback = (arg)=>{
    console.log(arg)
}

const LoadScript = (src , Callback)=>{
 let sc =document.createElement("script");
 sc.src = src;
 sc.onload = Callback("hey harry");
 document.head.append(sc)
}

LoadScript("https://www.prisma.io/",Callback)