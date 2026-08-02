const  defaultDish={
    spicelevel:"medium",
    portion:"regular"
}

const customerchoice={
    spicelevel:"extrahot",
}

const finalorder=Object.assign({},defaultDish,customerchoice);
console.log(finalorder);
//Object.freeze(finalorder);


finalorder.spicelevel="mild";
console.log(finalorder.spicelevel)

console.log(Object.keys(finalorder));
console.log(Object.values(finalorder));
console.log(Object.entries(finalorder));
console.log(finalorder)



