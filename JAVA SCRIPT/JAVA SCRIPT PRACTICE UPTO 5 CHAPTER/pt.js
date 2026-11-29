
// const obj = {

//     name: "Led blub",
//     price: "123",

// }
// console.log(obj);
// console.log(obj.name);
// console.log(obj.price);
// console.log(obj.size="23m");
// console.log(obj)

// 1)objects^^

// 2) CONDITIONAL STATEMENT

// i)if statement

// let age=18;

// if(age=18){
//     console.log("you can drive");
// }

// ii)if else statement

// let age=prompt("enter your age");

// if(age>18){
//     console.log("you can drive");
// }
// else{
//      console.log("you can't drive")
// }


// iii) if-else-if

// let age=prompt("enter your age");

// if(age>18){
//     console.log("you can drive");
// }
// else if(age==18){
//     console.log("you're age is not complete")
// }
// else if(age==0){
//     console.log("are you kidding")
// }
// else{
//     console.log("you can't drive")
// }

// 3)ternory operator

// let a = 6;
// let b = 9;
// let c = a > b ? (a - b) : (b - a);
// console.log(c)

// let marks=prompt("enter your marks");
// let result =  (marks>35) ? 'you are pass':'you are fail';

// console.log(result) 

// 3)loops in js
/* i) for loop
   
*/
// let a = 100;
// for (let i = 0; i < 100; i++) {
//     console.log(a + i)

// }

// let a = prompt("enter a starting number");
// let b = prompt("enter a last number");

// for (let i = a ; i <= b; i++) {
//     document.write(i +"<br>")
// }


// ii) for in loop

// let obj= {
//     name:- "sarvesh",
//     work:"web-dev",
//     salery:- "9LPA"
// }

// for (const key in obj) {
//      console.log(key);
// }

const object = {
    a: 1,
    b: 2,
    c: 3
};

for (const property in object) {

    console.log(`${property}: ${object[property]}`);
}


// 2)for off loop

// const array1 = ["a", "b", "c"];

// for (const element of array1) {
//   console.log(element);
// }

// 3)while loop

// let i = 0;

// while (i < 10) {
//     console.log(i)
//     i++;
// }

// 4)do while loop

// let i= 10; executed at least once a time

// do{
//     console.log(i)
//     i++;
// }while(i<6)

// 3)FUNCTION IN Js

// function sum(a, b, c = 10) {
//     console.log(a, b, c)
//     return a + b + c
// }
// result1 = sum(3, 2)
// result2 = sum(7, 5)
// result3 = sum(3, 2)
// result4 = sum(7, 5)

// console.log("sum is:", result1)
// console.log("sum is:", result2)
// console.log("sum is:", result3)
// console.log("sum is:", result4)

// ARROW FUNCTION

// const arrow = (x)=>{
//     console.log("i am arrow function",x)
// }

// arrow(34);
// arrow(55);
// arrow(54);
// arrow(75);
// const a=prompt("enter a first number")
// const b=prompt("enter second number")

// const sum = (a, b)=>{
//     let c =parseInt(a) + parseInt(b);
//     return c;
// }

// let m= sum(a,b);
// console.log(m)

// STRINGS IN JS

// let a="sarvesh"
// console.log(a[0]);
// console.log(a[1]);
// console.log(a[2]);
// console.log(a[3]);

// console.log(a.length)

// TEMPLATE LITERALS

// let real_name = "harry"
// let friend = "rohan"
// console.log("his name is" +  real_name + "his friend name is" +  friend) normal statement
//using tempalte raterals
// console.log(`his name is ${real_name} and his friend name is ${friend}`); 

// 3STRING PROPERTIES

// let b = "Celebration"

// console.log(b.toUpperCase());
// console.log(b.toLowerCase());
// console.log(b.length);
// console.log(b.slice(1, 5));
// console.log(b.slice(1));
// console.log(b.replace("tion", "ting")); //ending se replace karta hai not a start

// let a = "sarvesh";
// let b = "shubham";
// let c = "hitesh";
// console.log(a.concat(b, c, "  are friends"));

// let a = "sarvesh"
// let b= a.trim()
// console.log(a)
// console.log(b)


//ARRAY PROPERIES AND METHODS

// const fruits =["bananan","apple", "orange"]

// const a1 =[7,"string",false] //can be different data types

// console.log(fruits[0]);

// console.log(a1[2])


// let arr = [1,2,4,56,76,89,34,]

// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);
// console.log(arr[4]);
// console.log(arr[5]);
// console.log(arr[6]);
// console.log(arr[7]);
// console.log(arr.join(" and "));
// console.log(arr.toString())

// console.log(arr[0]= 5666);// can replace like this
// console.log(pop())
// remove last element in a array

// console.log(arr.push(1000));
// console.log(arr);// add the new element end of the array

// console.log(arr.shift());
// console.log(arr);//remove first element and return it

// console.log(arr.unshift(12));//add element to beigning of array

// let b= [ 1, "preeti","erica" ,"niyati"]

// console.log(delete b[0]);
// console.log(b) // delete 1 from the array
// console.log(b.length)// but length do not change


// let a = [1, 2, 3];
// let b = [4, 5, 6];
// let c = [7, 8, 9];
// console.log(a.concat(b, c))// return new array
// console.log(a)// does not change existed array

// let name = [ "erica","niyati","preeti","shivangi","disha","sharvari","rakul","adah"]

// console.log(name)
// console.log(name.sort())//sort an array alphabetically;

// let num = [1,4,3,2,6,8,0,7,8,5]
// console.log(num)
// console.log(num.sort())//order numbervise 0 to 9

//splice and slice

// const num = [1,2,3,4,5,6]
// console.log(num)
// console.log(num.splice(2,3,23,24,45))
// console.log(num)


// const num = [1,2,3,4,5,6]
// console.log(num)
// console.log(num.slice(1,3))//end be not the include
// console.log(num.slice(2,4))//end be not the include
// console.log(num.slice(4,6))//end be not the include
// console.log(num.slice(1,5))//end be not the include

// const num = [1,2,3,4,5,6]
// console.log(num)
// console.log(num.reverse())
// console.log(num)//array is change

//lopping in array  

//for each loop

// let a = [1, 23, 5, 7, 98]

// a.forEach((value, number, arr) =>{
//     console.log(value, number, arr)
// })

//for in loop
// let obj = {
//     a:2,
//     b: 7,
//     c: 8,
//     d: 9
// }
// for (const key in obj) {
//     if (Object.prototype.hasOwnProperty.call(obj, key)) {
//         const element = obj[key]; //in built property genrated by vs code
//         console.log(element,key,obj)

//     }
// }

//for off loop

// let a= [12,33,45,67,87]

// for (const element of a) {
//     console.log(element)  //in place of element you can also write the iterator or value
// }


//MAP FILTER IN JS

// let arr = [1,2,5,7,9,11]
// newArr= []

// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     newArr.push(element**2)
// }
// console.log(newArr)

//using map

// let arr = [1,2,5,7,9,11]

// let newArr= arr.map((e)=>{
//     return e**2
// })

// console.log(newArr)

// //filter
// let arr = [1, 2, 5, 7, 9,34,56,78, 11]
// const greaterThanseven = (e) => {
//     if (e > 7) {
//         return true
//     }
//     return false
// }
// console.log(arr.filter(greaterThanseven))


// reduce 

// let arr2 = [1,2,3,4,5,6]

// const red = (a,b)=>{
//     return a*b
// }

// console.log(arr2.reduce(red))

// Array From

console.log(Array.from("sararya"))