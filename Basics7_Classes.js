//Class - contains variables,functions,constructors
module.exports=class Person{
    age=25;
    get location(){
        return 'Canada';
    }
    constructor(firstname,lastname){ //A constructor is a special method that automatically runs when an object is created.
        this.firstname=firstname;// no need to declare the instance variable 'this.firstname' .It will get automatically declared when the 
        this.lastname=lastname;
    }
    fullName(){
        console.log(this.firstname+" "+this.lastname);
        //return this.firstname + " " + this.lastname;
    }

}
/*
let person=new Person(); // person is an object of class Person
console.log(person.age);
console.log(person.location); //for get function '()' not needed while calling the function
let person1=new Person("Tim","Jose");
console.log(person1.fullName());
let person2=new Person("chris","Jhon");
console.log(person2.fullName());*/

