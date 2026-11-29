// console.log('Welcome to Document Object Model in JS');

// //ChildNodes


// console.log(document.body.childNodes)
// console.log(document.body.childNodes[0])
// console.log(document.body.childNodes[1])
// console.log(document.body.childNodes[1].childNodes)
// //text node showing a blank place between elements

//Childrens.....

// let cont =document.body.childNodes[1]
// console.log(cont.firstChild);
// console.log(cont.lastChild)

// console.log(cont.firstElementChild)//ignore a text child and returns only one elements
// console.log(cont.lastElementChild)
// console.log(cont.lastElementChild.parentElement)
// console.log(cont.firstElementChild.children)//return HTML collection
// console.log(cont.firstElementChild.childNodes)//return node list in first child
// cont.lastElementChild.style.backgroundColor="yellow"

///

// console.log(document.body.firstElementChild.children[1])
// console.log(document.body.firstElementChild.children[1].nextElementSibling)//next element sibbling
// console.log(document.body.firstElementChild.children[1].previousElementSibling)//previous element sibbling