//SINGLE OBJECT CREATION

const car={brand:"toyota",color:"white"};
console.log(car);

//MULTIPLE OBJECT CREATION

function createcar(brand,color){
    return{brand,color}
}
const carsdata=[
    ["toyota" ,"white"],
    ["honda","red"],
    ["ford","black"],
],

const allcars=carsdata.map(([a,b])=>createcar(a,b));
console.log(allcars);

