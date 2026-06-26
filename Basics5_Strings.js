//String Array functions in js
let day="Tuesday";
console.log(day.length);
let subday=day.slice(0,4); //0 where it starts from and 4 is the index.4th index excluded ie, last index excluded
console.log(subday);
console.log(day[1]);

//split method
let splitDay=day.split('s');
console.log(splitDay[0]);
console.log(splitDay[1]);

let date='23';
let nextDate='27';
let differences=parseInt(nextDate)-parseInt(date); // String is converted into integer
console.log("difference:"+differences);

let newQoute=day+" is funday";
console.log("newQoute:"+newQoute); 

let val=newQoute.indexOf("day"); // finding index of d at  "tuesday"
console.log("Val:"+val); 
 
let value=newQoute.indexOf("day",5);
console.log("value:"+value); 

let count=0;
while(val!==-1)
{
 count++;
 val=newQoute.indexOf("day",val+1);
}
console.log("count:"+count);
console.log("val:"+val);