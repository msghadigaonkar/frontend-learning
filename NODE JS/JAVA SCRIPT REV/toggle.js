//Toggle class :--
// toggle means:--
// Agar class present hai → remove kar do
// Agar class nahi hai → add kar do ,its behave like on/off switch





document.getElementById("btn").onclick = ()=>{
    document.body.classList.toggle("dark")
    

    //external for change btn inner text also

    if(document.body.classList.contains("dark")){
        btn.innerText="Light Mode"
    }else{
         btn.innerText="Dark Mode"
    }

    //contains check if class present or not 
}