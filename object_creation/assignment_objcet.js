//single object creation

// const dish=
// {name:"pasta",
//     price:250};
// console.log(dish)

//multi[ple object creation

function createdish(name,price,stock){
    return {name,price,stock}
}
const varietydish=[
    ["pizza", 300,5],
    ["burger", 250],
    ["noodles", 100],
]
const newdish=varietydish.map(([a, b,c]) => createdish(a, b,c))
console.log(newdish)

//multiple object creation using constructor

// function createdish(name,price, stock){
//     this.name=name;
//     this.price=price;
//     this.stock=stock;
// }
// const varietydish=[
//     ["pizza",300],
//     ["burger",250],
//     ["noodles",100]
// ]
// const newdish=varietydish.map(([name, price]) => new createdish(name, price));
// console.log(newdish);


//creating objects using class

// class dish{
//     constructor(name,price){
//         this.name=name;
//         this.price=price;
//     };

// }
// const alldishes=[
//    ["pizza",250],
//    ["noodles",100],
//    ["franky",180],
// ]

// const newdish=alldishes.map(([a,b] ) => new dish(a,b));
// console.log(newdish);


