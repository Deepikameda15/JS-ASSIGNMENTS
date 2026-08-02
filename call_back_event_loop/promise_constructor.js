//promise.all()
//waits for all promises to succeed if one fails it rejects the whole operation
const fruits1=Promise.resolve("apple");
const fruits2=Promise.resolve("orange");
const fruits3=Promise.resolve("banana");
Promise.all([fruits1,fruits2,fruits3])
.then((result) => {
    console.log(result);
    return "fruits are damaged"
})
.then((damaged_fruit)=>{
    console.log("promise.all",damaged_fruit)
})





//promise.allsettled()
//returns the result of all promises
//(success  or failure)
Promise.allSettled([fruits1,fruits2,fruits3])
.then((result)=>{
    console.log("promise.allsettled",result);
})
.finally(()=>{
    console.log("fruits are fresh")
})




//promise.race() waits for the first promise to settle.

const fast=new Promise((resolve)=>
    setTimeout(()=>resolve("fast"),1000)
);
const slow=new Promise((resolve)=>
    setTimeout(()=>resolve("slow"),5000)
);
Promise.race([fast,slow])
.then((result)=>{
    console.log("promise.race:",result);
    throw new Error("error meassage")
})
.catch((err)=>{
    console.log("promise.race",err.message)
})


//for any it gives which object runs first and which gives first
const fruit1=Promise.reject("apple");
const fruit2=Promise.resolve("banana");
const fruit3=Promise.resolve("mango");
Promise.any([fruit1,fruit2,fruit3])
.then((result)=>{
    console.log("promise.any",result);
    return "fruits are not available "
})
.then((value)=>{
    console.log("promise.any",value);
})
