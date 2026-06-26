//Promises avoid Callbackhell
// Promise syntax
const promise=new Promise((resolve,reject)=>{
                          let sucess=true;
                          if(sucess){
                            resolve("operation sucessful");
                          }
                          else{
                            reject("operation failed");
                          }
});
console.log(promise);

//using then and catch
const mypromise=new Promise((resolve,reject)=>{
                                             let sucess=false;
                                             if(sucess){
                                                resolve("Data loaded successfully");
                                             }
                                             else{
                                                reject("Error loading data");
                                             }
});
mypromise.then(result => console.log(result)) //then :true :success
         .catch(error => console.log(error));// catch: false :fail

//finally
let prom= new Promise((resolve,reject)=>{
    resolve("Done");
})
prom.then((result)=>{ //promise is an object
    console.log(result);
})
.finally(()=>{
    console.log("Finally runs always");
})

