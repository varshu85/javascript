var marks=Array(6);
var marks=new Array(20,40,35,10,27,100);
var marks=[20,40,35,10,27,100]; 
console.log(marks[2]); //index2 = 35
console.log(marks);
marks[3]=14; // replaces index3 which holds the value 10 with value 14
console.log(marks);
console.log("length of array:"+marks.length); // to find length of the array
// push method
marks.push(65);  // push method used to add an element at the end of the array.
console.log(marks);
//pop method
marks.pop() // pop method used to removes the element from the end of the array
console.log(marks);
//method unshift
marks.unshift(13); // add an element at the begining of the array
console.log(marks);
console.log("Marks:"+marks);
//mehod shift
marks.shift() // removes an element at the begining of the array
console.log(marks);
console.log("index of 100:"+marks.indexOf(100)); // checking 100 is at index5
console.log(marks.includes(120)); // checks for a no. in the array
//sliced array
let submarks=marks.slice(2,5); // from the 2nd index to the 5th index excluding the 5th index
console.log("submarks sliced array:"+submarks);

// Sum of Array
let sum=0;
for(let i=0;i<marks.length;i++)
{
    console.log(marks[i]);
    sum=sum+marks[i];
}
 console.log("sum:"+sum);

 // Reduce Method in js
 let total=marks.reduce((sum,m)=>sum+m,0); // sum where is valued is stored,
 console.log("total:"+total);

let average=marks.reduce((avg,m)=>avg+m/marks.length,0);
console.log("Average:"+average);

//even array
let evenscores=[];
var scores=[12,13,14];
for(let i=0;i<scores.length;i++)
{
    if(scores[i] %2==0)
    {
        evenscores.push(scores[i]);
    }
}
console.log("Evenscores array:"+evenscores);

//filter
let newFilterEvenScores =scores.filter(s=>s%2==0);
console.log("newFilterEvenScores:"+newFilterEvenScores);

//mapping
let mappedArray=newFilterEvenScores.map(s=>s*3);
console.log("MappedArray:"+mappedArray);

//sum of mapped array
let totalVal=mappedArray.reduce((sum,val)=>sum+val,0);
console.log(totalVal);

//Filter map
var scores1=[12,13,14,16];
let sumVal=scores.filter(s=>s%2==0).map(s=>s*3).reduce((sum,val)=>sum+val,0);
console.log("sumVal:"+sumVal);

//String Array Functions - considers ASCII Codes
let fruits=["banana","mango","guava","apple"];
console.log(fruits.sort()); // ascending order
console.log(fruits.reverse()); // descending order

var scores=[12,3,19,16,14];
console.log(scores.sort()); //based on neumeric initial value ,will not give

//to sort numeric values
console.log(scores.sort((a,b)=>a-b));
console.log(scores.sort((a,b)=>b-a)); // Reverese


