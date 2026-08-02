console.log("RESTAURANT OPENED");
setInterval(()=>
    console.log("customer is waiting at the restaurant"),
1000);
setTimeout(()=>{
    console.log("customer is ordering pizza");
},2000);
Promise.resolve("restaurant")
.then((item)=>{
    console.log("pizza is getting ready",item);
    return "giving to customer"
})
.then((item)=>{
    console.log("pizza",item);
    throw new Error("worst taste")
})
.catch((error)=>{
    console.log("taste is not good",error.message);
})
.finally(()=>{
    console.log("restaurant is bad at preparing pizzas");
})

console.log("empty string")