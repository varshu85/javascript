//Function declarations
//older way of declaring function in js
function add(a,b){
    return a+b;
}
let sum=add(2,3); // function calling here. 
console.log("Sum:"+sum);

//newer way of declaring functions in js
// anonymous functions
let sumOfIntegers=function(c,d){
 return c+d;
}
console.log("sumOfIntegers:"+sumOfIntegers(2,3));

//arrow functions
// this is also anonymous function
let sumOfNumbers=(c,d)=>c+d;
console.log("sumOfNumbers:"+sumOfNumbers(2,3));
