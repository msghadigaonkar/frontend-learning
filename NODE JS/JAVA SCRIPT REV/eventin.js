console.log('Welcome To Events In js');

//Types nOf events 

//1)Click

let button=document.querySelector(".btn")

// button.addEventListener("click",()=>{
//     console.log('Button was clicked');
    
// })

//2)dblclick Event

// button.addEventListener("dblclick",()=>{
//     console.log('Button was dubbled click');
    
// })

// 3) mouseover Event
// Mouse element ke upar aate hi trigger hota hai.

// button.addEventListener("mouseover",()=>{
//     console.log('button was mouse over triggered');
    
// })

// 4) mouseout Event
// Mouse element se bahar jaate hi trigger hota hai.

// button.addEventListener("mouseout",()=>{
//     console.log('button was mouse out triggered');
    
// })

//5) keydown Event
// Jab koi key press hoti hai.
// button.addEventListener("keydown",()=>{
//     console.log('button was keydown triggered');
// })

// 6) keyup Event
// Key chodne par chalega.

// button.addEventListener("keyup",()=>{
//     console.log('button was keyup triggered');
// })

//7) input Event :--

// document.getElementById("name").addEventListener("input",()=>{
   
//     alert("user is typing...")
    
// })

//8) change Eventn:- use for select tag in html
// Value change hone ke baad (blur hone par) chalega.

// document.getElementById("select").addEventListener("change",()=>{
//     console.log('Selected new option');
    
// })

// 10) load Event
// Page load hote hi chalega.

// window.addEventListener("load",()=>{
//  alert('page load')
// })

// 11)submit Event
// Form submit hone par trigger hota hai....

document.getElementById("myform").addEventListener("submit",(e)=>{
    e.preventDefault()//page apne swabhavik kam ko rok dega aur
    alert("Form submited")//ye karega
})