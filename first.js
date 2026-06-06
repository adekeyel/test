const name="Lukman";
console.log(name);
const age=30;
console.log(age);
const studentDetails={
    name:"Lukman",
    age:30,
    course:"Computer Science"
};
console.log(studentDetails.course);

const colors=['red', 'blue', 'yellow', 'white'];
console.log(colors[3]);

const x=10;
const b=x-2;
const c=b+1;
console.log(c);

const votersAge=18;
if(typeof votersAge !== "number" || votersAge <=0){console.log("invalid input")}
else if(votersAge>=18){
    console.log("you are a valid voter");
}
else{console.log("you are not a valid voter");}
     