class car{
    constructor(brand){
        this.brand=brand;

    }
    start(){
        console.log("stock available");
    }
    stop(){
        console.log("stock not available");
    }
}
const c=new car("toyota");
console.log(c);
c.start();
//c.stop();


class child extends car{
    constructor(){
        super("suzuki")
    }
}
const t=new child();
console.log(t);
t.start();
//t.stop(); 