
// console.log("welcome")
// let button = document.getElementById("btn")

// button.addEventListener("click", () => {
//     alert("hey im click")
// })

// button.addEventListener("click", () => {
//     document.querySelector(".box").innerHTML = "<b>enjoy youre click<b> congratulation"
// })
let button = document.getElementById("co")
button.addEventListener("dblclick", () => {
   document.querySelector(".vox").style.backgroundColor = "yellow" 
})

button.addEventListener("contextmenu", () => {
     alert("don't right click please")                 //control of right click
 })

 
document.addEventListener("keydown", (e) => {
    console.log(e.key , e.keyCode)                //if we have key as a number
})