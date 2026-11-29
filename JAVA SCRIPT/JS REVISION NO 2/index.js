console.log('Welcome To JS Rev 2');
//Object

// const iteams = {
//     name:"car",
//     price:"12 lakhs",
// }

//ternory Operator

// let age = 18;
//  message= age>=18 ? "adult" :"minnor"
//  console.log(message);

// let marks = prompt("enter your marks");
// let result= marks>=35 ? 'Pass':'fail';
// console.log(result);

// if(marks<35){
//     console.log('fail');  
// }else if(marks>=40 && marks<=60){
//     console.log('Second class'); 
// }
// else{
//     console.log('First Class');

// }

//for in or for off loop

// const Num = [ 10,23,45,33,11];

// for (const index in Num) {
//    console.log(index);
//    //loop through key in object
// }

// for (const index of Num) {
//     console.log(index);
//     //loop through the value of an object
// }

// const colors = ["Yellow","Green","black","grey"];

// for (const key in colors) {
//     console.log(key);
// }

// for (const val of colors) {
//     console.log(val);

// }
// for (const index in colors) {
//     if (Object.prototype.hasOwnProperty.call(colors, index)) {
//         const element = colors[index];
//         console.log(index,element);

//     }
// }

// for (let i = 0; i < colors.length; i++) {
//     const element = colors[i];
//     console.log(element);

// }

// let i = 1;
// do{
//   console.log('do while loop',i++);

// }while(i<=5)

// functions in js

//squre root of enters number
// const Num= prompt('enter number')
// const sqrt = (num)=>{
//     return num*num
// }
// console.log(sqrt(Num));

//strings

// let a = "Qulification"
// let b= a.slice(6,12);//cation
// let c= a.indexOf("c")//index no of charcters
// console.log(c);
// let d = a.replace("Qulifi","Occupa")//replace
// console.log(d);
// let f = a.charAt(7)

//use a templete literal

// let first_number = 12;
// let secondnd_number = 6;
// console.log(`in this case ${secondnd_number} is a multiple of ${first_number }`);

//array in js

// let arr = [1,3,4,"banana",78,90, 45]
// let b =arr.push("Erica");//add the end
// let c = arr.pop()//remove from end
// let d= arr.unshift('niyati')
// let f= arr.shift()//remove from beigning
// let g= arr.splice(0,4,"new array")//delete 0 to 4 and return new array
// let m = arr.slice(1,3)// return 78 and 40 

//array methods

// let arr = [ 12,3,6,9,34,78,56,34,50,100,1000]
// let a= arr.includes(100)//true
// let b = arr.indexOf(9)//return position
// let c = arr.lastIndexOf(9);
// let d = arr.find( x=> x <20);//return the first element matching the condition
// let f = arr.findIndex(x=> x >100)//return the index number of that element
// let g= arr.some(x=> x >1000)//if any iteams paas a condition . return bullian value
// let m =arr.every(x=> x >=1000)// if all items paas a condition .......

//Transforming array methods 

// let arr = [5, 6, 8, 10, 20, 30, 40, 50, 60, 70, 100]
// let a = arr.map(x => x * x)//return the squre of array
// let b = arr.map(x=> x*4)
// let c =arr.filter(x=> x <50)//retun new fillterate array
// let d=arr.reduce((a,b)=>{
// return a + b
// })

let arr = [3, 5, 8, 9, 4, 55, 1, 12, 24, 25, 45, 65, 67, 87, 90]
const a = (e) => {
    if (e >= 5 && e < 30) {
        return true
    }
    return false
}

let res = arr.filter(a);
console.log(res);
