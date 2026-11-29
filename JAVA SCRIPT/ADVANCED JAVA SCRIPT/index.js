async function sleep() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(355)
        }, 2000);
    })

}

//IIFE
// (async function main() { 
//     let a = await sleep()
//     console.log(a)
//     let b = await sleep()
//     console.log(b);
// })()
// deconstruction in array
// (async function main() {
//      let  [x , y,...rest] = [1,5,4,7,9,0,4];
//      console.log(x,y,rest);
     
// })()

// deconstruction in array

// (async function main() {
//    let obj = {
//     a:1,
//     b:2,
//     c:3,
//     d:4
//    }
//    let {c,b} = obj
//    console.log(c,b);
// })()


//Spread operator in js

function sum (a,b,c) {
    return a+b+c
}

let arr = [1,4,6]
// console.log(sum(arr[0],arr[1],arr[2]));
// uing spread operator
//we can write

console.log(sum(...arr)); // arr ko kholdo
