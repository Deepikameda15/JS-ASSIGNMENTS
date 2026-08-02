
// //single object creation
const details={username:"deepika",pasword:"D@123#"};
console.log(details);


// factory function

function createUser(username,password){
    return{username,password,login(input){
       return  input===password;
    }};
}
const userdetails=[
    ["sara","hunter2"],
    ["neha","qwerty"],
    ["ravi",'abc123']
]

const details_of_user=userdetails.map(([username,password])  => createUser(username,password));
console.log(details_of_user);
console.log(details_of_user[0].login("hunter2"))


//constructor using new


function name(username,password){
    
        this.username=username;
        this.password=password;

};

name.prototype.login=function(input){
    return input === this.password;
}
const UserName=[
    ["sara","hunter2"],
    ["neha","qwerty"],
    ["ravi","abc123"]
]


const username1=UserName.map(([a,b])  =>  new name(a,b));
console.log(username1);
console.log(username1[2].login("hunter2"));



// // by using class
class User{
    constructor(username,password){
        this.username=username;
        this.password=password;

    }
    static isValidUsername(name){
            return name.length >= 4;
        
    }

}
const Userdetails=[
    ["neha","anc123"],
    ["sowmya","qwerty"],
    ["deepika","qwe123"]
];

const details_of_user=Userdetails.map(([username,password]) => new User(username,password));
console.log(details_of_user);


console.log(User.isValidUsername("neha"));
console.log(User.isValidUsername("ab"));



//2ND QUEST


"use strict";
const defaultsettings={
    theme:"light",
    notifications:{
        sms:true,
        email:false
    }
}
const userpreferences={
    theme:"dark",
    notifications:{
        sms:true
    }
}
const fixedsettings=Object.assign({},defaultsettings,userpreferences,{
    
         
        notifications: {
            ...defaultsettings.notifications,
            ...userpreferences.notifications
        }
    }
)
console.log(fixedsettings)
Object.freeze(fixedsettings)



try {
    fixedsettings.theme = "blue";
} catch (error) {
    console.log(error.message);
}

// fixedsettings.theme="blue"
console.log(fixedsettings)
    




//3rd question


"use strict"
class account{
    constructor(username){
        this.username=username;
        this.failedAttempts=0;
        this.isloggedin=false;
    }
    login(password, correctPassword) {
        if(  password !== correctPassword){
           this. failedAttempts++;
           this.isloggedin = false;
           console.log("Incorrect password");
        }
        if(this.failedAttempts>=3){
            //  this.failedAttempts = 0;
            console.log("account locked")
            // return;
        }
        else if(password==correctPassword){
             this.isloggedin = true;
            console.log("correct password")

        }
         
        }
          



set  failedAttempts(value){
    if(value<0){
        console.log("Failed attempts cannot be negative")
    }
    this. _failedAttempts=value;
}
get failedAttempts() {
    return this._failedAttempts;
}

get status(){
    if(this.failedAttempts>=3){
        return "locked";
    }   
     if(this.isloggedin==true){
            return "logged in"
        }
     else if(this.isloggedin==false){
            return "logged out"
        }
     this._status;  
       
}
}


const Acc = new account("neha");
try {
    Acc.status = "Logged in";
    
} 
catch (error) {
    console.log(error.message)
    
}
console.log(Acc.status);
Acc.login("abcd","acd")
console.log(Acc.status)
Acc.login("abc","ab")
console.log(Acc.status)

Acc.login("preth","wert")
console.log(Acc.status)

Acc.login("qwerty","qwerty")
console.log(Acc.status)


///5th question
class User {
    static totalUsers = 0;

    constructor(username) {
        this.username = username;
        User.totalUsers++;
    }

    logout() {
        console.log(`${this.username} logged out`);
    }
}

class Admin extends User {
    #password;

    constructor(username, password) {
        super(username);
        this.#password = password;
    }


    login(attempt) {
        if (attempt === this.#password) {
            console.log("Access granted");
        } else {
            console.log("Access denied");
        }
    }

    get hasPassword() {
        return !!this.#password;
    }

    logout() {
        super.logout();
        console.log("admin session cleared");
    }
}
class  GuestUser extends User{
    constructor(username){
        super(username);
    }

    logout(){
        super.logout()
        console.log("guest data cleared")
    }

}
const admin = new Admin("neha", "s3cret") 
const guest = new GuestUser("visitor1")
admin.login("wrong")
admin.login("s3cret")
const sessions=[admin,guest]
sessions.forEach(session=>{
      session.logout();

})
console.log(User.totalUsers)
console.log(admin.hasPassword);



//4th question

const sessionhandler={
    role:"guest",
    login: function() { 
        return `${this.username} logged in as ${this.role}`; 
    } ,
    logout: function() { 
        return `${this.username} logged out`;
     } 
}
const user1 = Object.create(sessionhandler);
 user1.username = "arjun"
const user2 = Object.create(sessionhandler);
 user2.username = "sara"
 user2.role = "admin"

console.log(user1.login())
console.log(user2.login())
sessionhandler.role = "member";
console.log(user1.login())
console.log(user2.login())
console.log(Object.keys(user1))
console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(user1)))

    

