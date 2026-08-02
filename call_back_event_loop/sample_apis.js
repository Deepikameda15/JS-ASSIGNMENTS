console.log("------student dteails-------");
function getStudent() {
    return new Promise((resolve) => {
        setTimeout(() => resolve({id:101}),1000);
   
});
}
function getMarks(studentId){
    return new Promise((resolve) => {
        setTimeout(() => resolve({marks:95}),1000);
    });
}
getStudent()
.then((student) => {
    console.log("student found");
    console.log(student);
    return getMarks(student);
})
.then((marks) => {
    console.log("marks found");
    console.log(marks);
})
.catch((err) => {
    console.log("error",err.message);
})
.finally(()=>{
    console.log("successfully fetched the student details");
});