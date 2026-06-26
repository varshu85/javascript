//Polymorphism is a feature where the same method behaves differently in different classes.
class A{
    display(){
        console.log("inside class A");
       }   
    }
 class B extends A{
    display(){ // <-- overriding happens here! Method overriding is the process of redefining a parent class method in the child class.
        console.log("inside class B");
    }
 }

let a=new A();
a.display();
let b=new B();
b.display();