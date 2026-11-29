const obj={
    name:"Sarvesh",
    age:23,
    status:"Single",
    isStraight:true,

}
console.log(obj.name,obj.status,obj.isStraight);

let age=22;

if(age>18){
    console.log("You are eligible");
}
else if(age<18){
    console.log("ur kidddooo noob !")

}else if(age<0){
    console.log("Lavde pagal hai kya")
}else{
    console.log("Something went wrong");
}

let marks = 12;

let result = (marks>35)? "Ur pass":"khud gaye guru"
console.log(result)

//loops

for(let i=1;i<100;i++){
    console.log(i+1)//print 100
}

for(key in obj){
    console.log(key);
}

let arr=["sarvesh","manohar","rakesh"]

for(const element of arr){
    console.log(element)
}
arr.forEach(element => {
    
});


for(let i;i<11;i++){
    let a=12
   let table=a*i;
   console.log(table)
}