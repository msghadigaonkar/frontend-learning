console.log("script.js intializing..")

// let boxes = document.getElementsByClassName("box")
let boxes = document.querySelector(".container").children

function getRandomColor(){
    let val1 =Math.ceil(0 +Math.random()*255)
    let val2 = Math.ceil(0 +Math.random()*255);
    let val3 = Math.ceil(0 +Math.random()*255);                //a + r = (b-a) formula of random   where a = 0 , and b= 255 so 255-0 =_255_
                                                                //ceil return integer value
    return `rgb(${val1}, ${val2} ,${val3})`
}

Array.from(boxes).forEach( (e)=>{
    e.style.backgroundColor = getRandomColor()
    e.style.color = getRandomColor()
})                                                //bcz html collection me for each method naahi hota isliye usko array banan

// let a = setInterval( (e)=>{
//     document.querySelector(".baxa").style.backgroundColor = getRandomColor()
// }, 1000)

// console.log(a)     //clearInterval(value) using this we can stop interval

let a = setTimeout( (e)=>{
    document.querySelector(".baxa").style.backgroundColor = getRandomColor()  //runs once after a certain period of time
}, 2000)  // after 2 sec color change

 //clearTimeout(value) using this we can stop setTimeout