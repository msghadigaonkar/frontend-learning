console.log('welcome');

let btn=document.querySelector(".switch")
let bulb=document.querySelector(".bulb")

btn.addEventListener("click",()=>{
    bulb.classList.toggle("glow");
    btn.classList.toggle("glow");

    
    if(btn.classList.contains("glow")){
        btn.innerHTML="ON"
    }else{
        btn.innerHTML="OFF"
    }
    
})