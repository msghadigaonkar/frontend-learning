function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

greet("MS", ()=>{
    console.log('callback execute');
    
});

//Function ko argument me pass karna = callback