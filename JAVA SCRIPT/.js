function getData(params) {
    new Promise(resolve,reject)=>(
        setTimeout(()=>{
            resolve(200)
        },3500)
    )
      
 }
getData()