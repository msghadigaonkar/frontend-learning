const btn=document.querySelector(".btn");
const btn2=document.querySelector(".add")
btn.addEventListener("click",()=>{
    btn.style.backgroundColor="green"
    console.log("Hi am in the code");
})
btn2.addEventListener("click",()=>{
    btn2.innerHTML="<h1>hi</h1>"
})
