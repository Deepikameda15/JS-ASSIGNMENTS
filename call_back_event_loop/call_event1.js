console.log("train is at the station")

setInterval(() =>{
    console.log("train is running");
},1000)

setTimeout(() =>{
    console.log("train is departed");
},2000)
Promise.resolve("chennaiparcel")
  .then((parcel)=>{
    console.log("parcel received",parcel);
    //console.log("parcel is moved to banglore",parcel);
    return "bangloreparcel"
  }

)
.then((parcel)=>{
    console.log("parcel is moving to banglore",parcel);
    console.log("engine failed",parcel);
    throw new Error("repair required");

})
.catch((err)=>{
    console.log("error",err.message);

});


console.log("passengers are boarding to the train");