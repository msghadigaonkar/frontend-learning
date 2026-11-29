// console.log('Welcome to Array');
// arr=[12,23,45,65]//this is array 
// arr2=[12,"harry","ramesh",false]
// //array can hold multiple data type as well
// a=arr[3]
// b=arr.length
// c=arr[3]=54 
// d=arr
// //change number through index number bcz array is mutable its can be change
// e=typeof(arr) //in js script array is type of a object 
//variable without key words like let var its consider global variable and run its
//Now we are discussingv about some array method in Js
// let arr3=[12,23,34,4,5,56,65]
// let tostr=arr3.toString()
// let tp=typeof(tostr)//covert array to strig
// let j=arr3.join("-")//join all array element using -
// let p=arr3.pop()//remove last element from array
// let pu=arr3.push(100)//add element at the end

// let removed = arr3.shift();//remove first element
// console.log(arr3);

// let len = arr3.unshift(900);//add element at first and return new lenght
// console.log(arr3);//updated array 900 is first element

// let d= delete arr3[4]//delete 4th element

// let arr_1=[1,2,3]
// let arr_2=[4,5,6]
// let arr_3=[7,8,9]

// conc=arr_1.concat(arr_2,arr_3)
// console.log(conc);
// //return concated join of 3 array [1,2,3,4,5,6,7,8,9]

// arrayy=["Farhan","Sarvesh","Aarya","Riya","trevis","martin","xavior"]
// sorti=arrayy.sort() //sort in alphabeticalli order

//some 3 methods 

//1)splice syntax:-array.splice(start, deleteCount, item1, item2, ...)

             

// let a1=[10,20,30,40,50,60,70,80]
// let upd=a1.splice(2,1,25,26)//[10, 20, 25, 26, 40, 50, 60, 70, 80]
// let sl=a1.slice(2,6)//6 is not include
// let rev=a1.reverse()

//Looping Through Array
//syntax array.forEach((value, index, array) => {
    // logic
// });
// // forEach() ek array method hai jo array ke har element par ek function chalata hai.
// Ye kuch return nahi karta, sirf kaam karta hai..

// const numbers = [10, 20, 30];

// numbers.forEach((value, index) => {
//     console.log(index, value);
// });

// const Marks=[34,67,87,90,50]
// Marks.forEach(m=>{
//     console.log("Marks Of student:",m);
    
// })

// map() ek array method hai jo:

// Array ke har element par ek function chalata hai

// Result ko collect karke ek NEW array return karta hai

// 📌 Important:
// map() always returns a new array
// forEach() kuch return nahi karta

// const num = [2,3,4,5,6,7,8]
// const dub=num.map((num)=>num*2)
// console.log(num);
// console.log(dub);

// const price_INR=[100,200,300,400,500]
// price_USD=price_INR.map((p)=>{
//     return p/83
// })
// console.log(price_USD);
//Map method use  for creating new array 


//Filter
// filter() ek NEW array banata hai jisme sirf WOH elements hote hain jo condition ko pass karte hain.

// nums=[10,45,23,67,87,90,67,45,70,78]
// a=nums.filter((n)=>{
//    return n>=60
// })
// console.log(a); 

// b=nums.filter((n)=>{
//     return n%2==0
// })
// console.log("evens",b);

//REDUCE >> CONVERT ALL ARRAY ELEMENT INTO SINGLE OUTPUT

//array.reduce((accumulator, currentValue) => { ... }, initialValue)

// let arr=[1,2,3,4,5]
// let total=arr.reduce((acc,curr)=>{  //12345 is a current value
//     return acc+curr
// },0)                 //acumalator start from zero
// console.log(total);

//ARRAY FROM

//Create a new array from any other array like/iterable object

// Array.from(object, mapFunction)

// arr=Array.from("Welcome")
// console.log(arr)

//Set -> Array

// const s = new Set([1,2,3,4,3,2,1])
// newAr=Array.from(s)
// console.log(newAr);

//reduce with map function

let arr=[1,2,3,4,5,6,7]
let NewArr=Array.from(arr,(n)=>{
    return n*2
})
console.log(NewArr);









// Array.from() already has a built-in mapping feature. we can't use map keyword
//Discuss More Example to Clarify all methods

