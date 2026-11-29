// function getData() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(455)
//         }, 3500);
//     })
// }

// console.log("loading moduals")

// console.log('do something else')

// console.log('load data')

// let data = getData()

// console.log(data);//print data

// data.then((v)=>{

// console.log('process data');
// console.log('congratulation');

// })


// NOW using async await function we can write clean code



// async function getData() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(455)
//         }, 3500);
//     })
// }

// async function main() {

//     console.log("loading moduals")

//     console.log('do something else')

//     console.log('load data')

//     let data = await getData() // stop function here for waiting promise

//     console.log(data);//print data

//     console.log('congratulation');
//     console.log('taxt 2 ');
    
    
// }

// main()


// fetch API


async function getData() {
   let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
     let data = await x.json()  //also x.text
     console.log(data)
}



async function main() {

    console.log("loading moduals")

    console.log('do something else')

    console.log('load data')

    let data = await getData() // stop function here for waiting promise

    console.log(data);//print data

    console.log('congratulation');
    console.log('taxt 2 ');
    
    
}

main()
