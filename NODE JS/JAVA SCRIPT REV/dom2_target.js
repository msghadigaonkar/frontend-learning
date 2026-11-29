// console.log('Welcome to console');
//access through ClassName//
// let clName=document.getElementsByClassName("box") 
// console.log(clName);

// clName[1].style.backgroundColor="red"

//--Access Throgh the Id name--//
// let id_name=document.getElementById("buksa")
// console.log(id_name);                //Id ek hi element me dal sakte hai ek hi element ko select karega
// id_name.style.backgroundColor="yellow"


//---query selector----//

// let qu_select=document.querySelector(".box")
// console.log(qu_select);  //select a 1st box only

// let qu_select_all=document.querySelectorAll(".box")
// console.log(qu_select_all); //select all boxex jisme class box ho


//--This two is a opional selectors in js--//

// let tag_name=document.getElementsByTagName("div")
// console.log(tag_name);   //select through Tag name

// let select_name=document.getElementsByName("Harry")
// console.log(select_name);

//--tips:--
// let qu_select_all=document.querySelectorAll(".box")
// console.log(qu_select_all); //Return html collection its array so we can't implement color so

// let qu_select_all=document.querySelectorAll(".box").forEach((e)=>{
//     console.log(e);
//     e.style.backgroundColor="yellow"
    
// })

//DOM Imporatant Properties

// const innr_txt=document.querySelector(".box").innerText="Bos**ke"
// console.log(innr_txt);

// const innr_html=document.querySelector(".box").innerHTML //return <h1>Hey i am MS</h1>
// console.log(innr_html)

// const innr_txt=document.querySelector(".box").innerText //return Hey i am MS
// console.log(innr_txt);


// console.log(document.querySelector(".box").textContent);//Hidden text bhi return karta hai jo innerText nahi karta
// // CSS se hidden (display: none)

// console.log(document.querySelector("#name").value="MS") //Input textbox ya form fields ke value set/read karne ke liye.

// console.log(document.querySelector(".box").className = "newClass")//Element ki class set/change karne ke liye.

// const classList=document.getElementById("boxx");

// boxx.classList.add("Active")
// boxx.classList.remove("box")
// boxx.classList.toggle("dark-mode")
// console.log(classList);  //add class Active remove class box and toggle darkmode

// console.log(document.getElementById("boxx").id = "newBoxId"); update id 

//You ca also use i).src ii).href iii).style


//Toggle class :--
// toggle means:--
// Agar class present hai → remove kar do
// Agar class nahi hai → add kar do ,its behave like on/off switch

// let div_element=document.createElement("div")
// console.log(div_element);
// div_element.className="creative div"
// div_element.innerHTML="<h1>Hey I am a Creative div in js</h1>"
// console.log(document.body.append("This is text"));//body me add hoga 
