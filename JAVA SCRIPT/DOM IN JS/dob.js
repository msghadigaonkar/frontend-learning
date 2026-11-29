// document.body.style.backgroundColor = "red";

//working the dom 

//child nodes 

// console.log(document.body.childNodes)


//  console.log(document.body.childNodes[0])//text

//  console.log(document.body.childNodes[1])//container

//  console.log(document.body.childNodes[2])//text

//  console.log(document.body.childNodes[3])//script


//  console.log(document.body.childNodes[1].childNodes)
// [text, div.box, text, div.box, text, div.box, text, div.box, text, div.box, text]

//FIRST LAST CHILD AND ELEMENT CHILD

//  let cont = document.body.childNodes[1]

//  console.log(cont.firstChild)
//  console.log(cont.lastChild)

//  but for ignoring text node we can use element child nodes

// console.log(cont.firstElementChild)
// console.log(cont.lastElementChild)

// console.log(cont.firstElementChild.style.backgroundColor="red")

// console.log(cont.firstElementChild.parentElement)

// console.log(document.body.firstElementChild.childNodes)//return all nodes 

// console.log(document.body.firstElementChild.children)//return html element

// console.log(document.body.firstElementChild.children[0])
// console.log(document.body.firstElementChild.children[1])
// //element siblings
// console.log(document.body.firstElementChild.children[3].nextElementSibling)
// console.log(document.body.firstElementChild.children[3].previousElementSibling)
// console.log(document.body.firstElementChild.children[3].previousSibling)


//NEW GETELEMET BY ID CLASS ETC ALL

// let boxex = document.getElementsByClassName("box")

// console.log(boxex)

// boxex[2].style.backgroundColor = "red"

// document.getElementById("boxsarr").style.backgroundColor="yellow" //access by id


//querySelectors

// document.querySelector(".box").style.backgroundColor = "green" ; //return the first elemrnt which is class match


// console.log(document.querySelectorAll(".box"))
//NodeList(5) [div.box, div.box, div.box, div#boxsarr.box, div.box] return all html element

//for accesing all the element we can using loop 

// document.querySelectorAll(".box").forEach(e => {
//  e.style.backgroundColor = "aqua"
// });
