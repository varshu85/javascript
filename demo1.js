"use strict";
let message = "Hello";
console.log(message);
//message = 200;
//console.log(message); //error
let age = 20;
console.log(age);
let isActive = true;
console.log(isActive);
//array
let numbers = [1, 2, 3]; // array declaration
let data = "Hello!"; //any is the keyword only in js
console.log(data);
data = 200;
console.log(data);
function add(a, b) {
    return (a + b);
}
console.log(add(3, 4));
//console.log(add(3,"4")); this will give error ,string is not assiganable to paratmetr type
//objects
let user = { name: "Bob", age: 30 }; //user object having 2 param
console.log(user);
//user:{location:string}={location="USA"}; //this will shows error ,external property assignment is not allowed in ts
//console.log(user);
