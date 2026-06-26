//JS Oops-inheritance :Inheritance allows a child class to use the properties and methods of a parent class.
const Person=require("./Basics7_Classes"); //importing from Basics7

class Pet extends Person {
     //get location(){
        //return "USA" //overrides canada
     //}
     constructor(firstname,lastname){ 
        super(firstname,lastname)
     }

}
let pet=new Pet("SAM","SAN");
console.log(pet.fullName());
console.log(pet.location);