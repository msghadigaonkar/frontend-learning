//for loop;

// for(let i=10;i>=1;i--){
//     console.log(i);
// }
// //print even num between 1-100;
// for(let i=1;i<100;i++){
//     if(i%2==0){
//         console.log(i)
//     }
// }
// //print odd num
// for(let i=1;i<100;i++){
//     if(i%2!=0){
//         console.log(i)
//     }
// }

// n=5;
// sum=0;

// for(let i=1;i<=5;i++){
//     console.log(sum=sum+i)
// }

//multiplication table
// let num = 7;

// for (let i = 1; i <= 10; i++) {
//     console.log(`${num} x ${i} = ${num * i}`);
// }

//Print array

// let arr=[12,23,34,12]

// for(let i=0;i<arr.length;i++){
//        console.log(arr[i])   
// }
// //sum of array


// const number=[1,2,3,4,5]
// sum=0;
// for(let i=0;i<arr.length;i++){
//       sum+=number[i]
      
// }
//  console.log(sum) 
//  let avg=sum/number.length;
//  console.log(avg) 

 //for in loop

// const car={
//     color:"black",
//     model:"Tata ciera",
//     type:"Ev",
//     engine:1200
// }
// for(feature in car){
//     console.log(feature)
// }

// //print key nd value
// for(feature in car){
//     console.log(feature+":"+car[feature])
// }
// //for in with arr;
// const arr=["Sarvesh","Motherhood","jerry",true,false,1200];

// for(key in arr){
//     console.log(key+":"+arr[key]);
// }

// const bag=["apple","banana","lichi","mango","chiku"]

// for(let fruits of bag){
//     console.log(fruits)
// }


// let numbers=[10,20,30,40,50];

// let largest =numbers[0];

// for(num of numbers){
//     if (num>largest){
//         largest=num;
//     }
// }
// console.log(largest)
 
//for each loop;

// let num= [1,2,3,4,5,6,7,8,9,10]

// num.forEach((even)=>{
//     if(even%2==0){
//         console.log(even)
//     }
// })

// let cart=[200,300,230,400,450,500]
// let total=0;
// cart.forEach((price)=>{
//    total+=price;
   
// })
// console.log(`bill of ur shopping ${total}`)

// let students = [
//     { name: "Rahul", marks: 82 },
//     { name: "Priya", marks: 35 },
//     { name: "Amit", marks: 28 },
//     { name: "Neha", marks: 90 }
// ];

// students.forEach((student)=>{
//     if(student.marks>35){
//         console.log(student.name +" PASS");
//     }
//     else{
//         console.log(student.name+" FAIL");
//     }
// })

//map use to return new array from old one;

// let oldPrices=[100,230,300,400,500]

// let newPrices= oldPrices.map((price)=>{
//     return price + 100;
// })
// console.log(newPrices)

//2. filter() - Select Data

//👉 Use filter() when you want only the elements that match a condition

// let marks =[34,45,56,67,87,76,35.12,55,90]

// let passed = marks.filter((res)=>{
//     return res>35;
// })
// console.log("Stuent who passed the exam are" +  passed)
