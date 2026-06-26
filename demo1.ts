let message : string = "Hello";
console.log(message);
//message = 200;
//console.log(message); //error
let age:number=20;
console.log(age);
let isActive:boolean=true;
console.log(isActive);

//array
let numbers : number[]=[1,2,3]; // array declaration
let data : any ="Hello!" //any is the keyword only in js
console.log(data);
data = 200;
console.log(data);
function add(a:number,b:number) :number{ //
return(a+b);
} 
console.log(add(3,4));
//console.log(add(3,"4")); this will give error ,string is not assiganable to paratmetr type
 
//objects
let user:{name:string,age:number} ={ name:"Bob",age:30};//user object having 2 param
console.log(user);
//user:{location:string}={location="USA"}; //this will shows error ,external property assignment is not allowed in ts
//console.log(user);

    

