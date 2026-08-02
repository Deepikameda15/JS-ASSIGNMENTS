console.log("train is at the station")

setInterval(() =>{
    console.log("train is running");
},1000)

setTimeout(() =>{
    console.log("train is departed");
},2000)
Promise.resolve("chennaiparcel")
  .then((parcel)=>{
    console.log("parcel received");
    console.log("parcel is moved to banglore");
    return "bangloreparce"
  }

)
.then(()=>{
    console.log("parcel is moving to banglore");
    console.log("engine failed");
    throw new Error("repair required");

})
.catch((error)=>{
    console.log("error",error);

})


.finally(()=>{
    console.log("successfully repaired")
})

console.log("passengers are boarding into the train");