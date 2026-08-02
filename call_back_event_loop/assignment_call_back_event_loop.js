console.log("A.station master starts duty");
setTimeout(()=>console.log("B.late train arrives"),0);
const announce=setInterval(()=>{
     console.log("c.repeated announcements");
},100);
Promise.resolve()
.then(() =>console.log("d microtask1"))
.then(() => console.log("e.microtask2"));
    setTimeout(()=>{
        console.log("f. clearing announcements");
        clearInterval(announce);

    },250);
console.log("g.station master ends duty");


//1) at first it prints the station master duty started
//station master ends the duty
//it goes to timeout and print only once  late train arrives
// it comes to microtask  and prints the ouutput statements
//it comes to settimeout function and print that output statement
//settimeout function macrotask and it prints the output statement 



function stationOnework(data){
    return new Promise((resolve)=>{
        setTimeout(()=>resolve("parcel is sorted at the station"),100);
    });
}
function stationTwowork(data){
    return new Promise((resolve)=>{
        setTimeout(()=>resolve("station2 processed "),500);
    });
}

function runPipeline(){
    return Promise.resolve("parcel dispatched")
    .then((data)=>{
        console.log("step1:",data);
        return stationOnework();
    })
   .then((data)=>{
        console.log("step2",data);
        return stationTwowork(data);
    })
    .then((finaldata)=>{
        console.log(finaldata);
    });

}
runPipeline();



// Function 1
function checkRoom() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Checking room...");
            resolve("Room Available");
        }, 2000);
    });
}

// Function 2
function bookRoom(roomStatus) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Booking room...");
            resolve("Booking Successful");
        }, 3000);
    });
}

async function hotelBooking() {

    console.log("Hotel Booking Started");

    const room = await checkRoom();
    console.log(room);

    const booking = await bookRoom(room);
    console.log(booking);

}

hotelBooking();






function stationOnework(data){
    return new Promise((resolve)=>{
        setTimeout(()=>resolve("parcel is sorted at the station"),100);
    });
}
function stationTwowork(data){
    return new Promise((resolve)=>{
        setTimeout(()=>resolve("station2 processed "),500);
    });
}

 async function runPipeline(){
   console.log("parcel dispatched");
   const parcel=await stationOnework();
   console.log(parcel);

    const same_parcel=await stationTwowork();
    console.log(same_parcel);
}
runPipeline();


//3rd question

function unreliableServer(delayMs, label) { 
     return new Promise((resolve) => {    
        setTimeout(() => resolve(` Response from ${label}`), delayMs); 
    }) 
}

function  withTimeout(promise,ms){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("it wiull print for the first time");
        },1000)
    })
   
}

Promise.race([unreliableServer("server1",10000),
    withTimeout(3000)])
.then((result)=>{
    console.log("it will prist first")
    throw new Error("error message")

})
.catch((err)=>{
    console.log("err:",err.message)
})



// //4th question
function checkStation(name, willFail) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (willFail)
                reject(new Error(`${name} is offline`));
            else
                resolve(`${name} is ok`);
        }, Math.random() * 1000);
    });
}   // <-- checkStation() ends here

const stations = [
    checkStation("Chennai", false),
    checkStation("BLR", true),
    checkStation("NLR", false),
    checkStation("Hyd", true)
];

Promise.all(stations)
    .then((result) => {
        console.log("Promise.all:", result);

        throw new Error('it is failed')
    })
    .catch((error)=>{
        console.log("error message:",error.message)
    })



    //by using all settled


    function checkStation(name, willFail) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (willFail)
                reject(new Error(`${name} is offline`));
            else
                resolve(`${name} is ok`);
        },  100);
    });
}   // <-- checkStation() ends here

const stations = 
    [
    checkStation("Chennai", false),
    checkStation("BLR", true),
    checkStation("NLR", false),
    checkStation("Hyd", true)
];

Promise.allSettled(stations)
    .then((results) => {

        let  okcount=0;
        let failedcount=0;
        let failedstations=[]
        for(const result of results){
            if(result.status === "fulfilled"){
                okcount++;
            }
            else{
                failedcount++;
                stations.push("chennai is ok")
            }


        }
         const summary = {
            okcount,
            failedcount,
            failedstations:[]
        };

        console.log(summary);



         

        console.log("Promise.all:", results);

        //throw new Error('it is failed')
    })
    // .catch((error)=>{
    //     console.log("error message:",error.message)
    // });

//5th question

//PROMISE.ANY
const mirror1 = new Promise(( resolve,reject) => 
    setTimeout(() => reject(("Mirror 1 down")), 200)); 
const mirror2 = new Promise((resolve,reject) => setTimeout(() => 
    resolve("Mirror 2 OK"), 800)); 
const mirror3 = new Promise((resolve, reject) => setTimeout(() =>
     reject("Mirror 3 down"), 400));
const mirror4 = new Promise((resolve, reject) => setTimeout(() =>
     reject("Mirror 4 down"), 400));

Promise.any([mirror1,mirror2,mirror3,mirror4])
.then((result)=>{
    console.log("it is printed first");
    //throw new Error("it failed")
})
.catch((error)=>{
    console.log("error:",error.message);
});

//PROMISE.RACE
const mirror1 = new Promise(( resolve,reject) => 
    setTimeout(() => reject((new Error("Mirror 1 down")), 200))); 
const mirror2 = new Promise((resolve,reject) => setTimeout(() => 
    resolve("Mirror 2 OK"), 800)); 
const mirror3 = new Promise((resolve, reject) => setTimeout(() =>
     reject("Mirror 3 down"), 400));
const mirror4 = new Promise((resolve, reject) => setTimeout(() =>
     reject("Mirror 4 down"), 400));

Promise.race([mirror1,mirror2,mirror3,mirror4])
.then((result)=>{
    console.log("it is printed first");
    throw new Error("it failed")
})
.catch((error)=>{
    console.log("error:",error.message);
});



// 6th question


    // 1. Async generator function
async function* issueTickets(count) {
    for (let i = 1; i <= count; i++) {

        // Wait 500 ms
        await new Promise((resolve) => {
            setTimeout(resolve, 500);
        });

        // Yield one ticket
        yield `Ticket #${i} issued`;
    }
}

// 2. Consume using for-await-of
(async () => {
    for await (const ticket of issueTickets(4)) {
        console.log(ticket);
    }

    // 3. Manual .next() calls
    const generator = issueTickets(4);

    console.log(await generator.next());
    console.log(await generator.next());
})();

/*
4. Difference between generator and async generator

Normal generator (function*)
--------------------------------
generator.next() returns:
{ value: ..., done: false }

Async generator (async function*)
--------------------------------
generator.next() returns a Promise.
After awaiting it, you get:
{ value: ..., done: false }
*/
