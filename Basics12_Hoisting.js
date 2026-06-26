class Employee{
    display(){
        let empid="E001"; //Hoisting is JavaScript's behavior of moving variable and function declarations to the top of their scope before code execution.
        console.log("Employee details:"+empid);
        

    }

}
let epmploye=new Employee();
epmploye.display();