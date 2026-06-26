// closure provides access to an element from its outer scope even after the inner scope is closed ,the value has been assigned to function
function greet(){
 let name="Varsha";
 function displayname(){ // inner scope
    return "Hello "+name;
 }
 return displayname(); // outer scope : here it retrun the function,NOT displayname()
}
const g = greet();
console.log(g);
//console.log(g());