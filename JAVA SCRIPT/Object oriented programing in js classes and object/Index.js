
// let obj = {
//     a : 1,
//     b:"harry"
// }

// console.log(obj);
 
// let animal = {
//     eats: true
// }

// let rabit = {
//     jumps:true
// }

// rabit._proto_ = animal ;


class Animal {
    constructor(name){
        this.name = name //save arg as name
        console.log('object is creating');
        
    }

    eats(){
        console.log("kha raha hoo");
        
    }

    jumps(){
        console.log('kood raha hu');
        
    }
}
 class lion extends Animal{     //inherited using extend keywords
    constructor(name){
        super(name)
        console.log('Lion is ROARING'); //overwrite
        
    }
    eats(){
        super.eats()
        console.log("kha raha hoo roar roar...");
        
    }

 }

let a = new Animal('bunny')

console.log(a);

let l = new lion("sheru")