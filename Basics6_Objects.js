//js Objects : object is a collection of properties
let person={
    firstname:'Tim',
    lastname:'Joe',
    age:24,
    fullName:function()
    {
        console.log(this.firstname+this.lastname);
    }
}
console.log(person.fullName());
console.log(person.firstname);
console.log(person.lastname);
console.log(person['lastname']); // different types of printing lastname

person.firstname='Tim Dane'; //can make changes in any of the properties
console.log(person.firstname); // firstname changing
person.gender='Male'; // can add new property
console.log(person);
delete person.gender; //  delete property
console.log(person);
console.log('gender' in person); //check whether a property is present in the object
 
for(let key in person)
{
    console.log(person[key]);

}
/*let plane = {
    name: "Emirates",
    no: 25,
    city: "London"
};
console.log(plane.name);    // Emirates
console.log(plane);*/


