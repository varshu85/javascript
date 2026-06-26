class Vehicle{  /*abstract class is a class that cannot be used to create objects directly.Used as a base class for other classes .*/
 noofwheels(){                  

    }
}
class Car extends Vehicle{
    noofwheels(){
    console.log("car has 4 wheels");
    }
}
let v=new Vehicle();
v.noofwheels();
let c=new Car;
c.noofwheels();

