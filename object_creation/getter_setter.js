class car{
    constructor(brand){
        this.brand=brand;
        this.speed=0;
        this.color="white";//actual stored value

    }
    set speed(value){
        if(value<0||value>120){
            console.log("the speed value must be between 0 to 120")
        }
        if(typeof value !== "number"){
            console.log("The speed must be in number"); 
        } 
        this._speed = value;
    }
    get speed(){
       return  this._speed;
    }

    set color(value){
        if(typeof value !== "string"){
            console.log("color must be string")

        }
        if(value === "pink"){
            console.log("it is not allowed")
            return;
        }
        this._color=value
    }
    get color() {
       return  this._color;
    }
}

const mycar = new car("BMW");
mycar.speed=100;
mycar.color="pink"
console.log(mycar);
console.log(mycar.speed);
console.log(mycar.color)
