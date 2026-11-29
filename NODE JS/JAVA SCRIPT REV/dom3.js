//Here we can discuss more insertion methoods used in dom at idustrial level

// //1) Node.append(e) :-Node ke end me element add karta hai.

// let boxa=document.querySelector(".boxa")
// let p = document.createElement("p");
// p.innerText = "I am APPENDED";

// boxa.append("p")

// console.log(boxa);
// console.log(p)

//pehle hello ayyega  end me p aayega
//2. node.prepend(e) :Node ke starting me element add karta hai.

// let boxa=document.querySelector(".boxa")
// let p = document.createElement("p");
// p.innerText = "I am PREPENDED";

// boxa.prepend("p")

// console.log(boxa);
// console.log(p)

// //p pehle aayega badme heloo

// //3. node.before(e):-Selected node ke pehle element insert karta hai.

// let boxa=document.querySelector(".boxa")
// let p = document.createElement("p");
// p.innerText = "I am BEFORE";

// boxa.before("p")

// console.log(document.body);
// console.log(p)

// //Boxa element ke pehle aur element ke bahar insert karta hai
// //"p"
// //<div class="boxa">helo</div>

// 5. node.replaceWith(e) :- Purane node ko completely replace karta hai naye node se.


// let boxa=document.querySelector(".boxa")
// let p = document.createElement("p");
// p.innerText = "I am REPLACEWITH";

// boxa.replaceWith("p")
// console.log(boxa);

// console.log(document.body);
// console.log(p)

// //helu ki jagah "p" insert hoga


//Insert adajacentHTML/text/element

// Ye method kisi existing element ke aas-paas naya HTML / Text / Element insert karne ke liye use hota hai.

// Iska 1st parameter ek position hota hai
// Iska 2nd parameter HTML text / simple text / element hota hai.

// 4 positions hote hain:

//1)Ye method kisi existing element ke aas-paas naya HTML / Text / Element insert karne ke liye use hota hai.

// Iska 1st parameter ek position hota hai
// Iska 2nd parameter HTML text / simple text / element hota hai.

// 4 positions hote hain:  

//1)1) "beforebegin"
// ➡ Element ke just pehle insert karta hai
// (But element ke baahar)


// let boxa=document.querySelector(".boxa")
// boxa.insertAdjacentHTML("beforebegin","<p>I am inserted before element</p>")
// console.log(document.body);

// // <p>Inserted Before BOX</p>
// // <div id="box">Hello</div>


// //2) "afterbegin"

// // ➡ Element ke andar, bilkul starting me insert karta hai.

// let boxa=document.querySelector(".boxa")
// boxa.insertAdjacentHTML("afterbegin","<h1>Start text</h1>")
// console.log(document.body);

// /* <div id="box">
//    <h3>Start Text</h3>
//    Hello
// </div> */


// // 3) "beforeend"

// // ➡ Element ke andar, end me (closing tag ke just pehle) insert karta hai.

// let boxa=document.querySelector(".boxa")
// boxa.insertAdjacentHTML("beforeend","<h1>end text</h1>")
// console.log(document.body);

// /* <div id="box">
//    Hello
//    <p>End Text</p>
// </div> */

// // 🔵 4) "afterend"
// // ➡ Element ke baahar, closing tag ke just baad insert karta hai.

// let boxa=document.querySelector(".boxa")
// boxa.insertAdjacentHTML("afterend","<h1>Inserted After the Box</h1>")
// console.log(document.body);

// // <div id="box">Hello</div>
// // <h1>Inserted After BOX</h1>


