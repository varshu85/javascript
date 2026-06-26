function display(){
    try{
        let result=10/2
        console.log(result);
       }
    catch(error){
        console.log("An Error Occured" + error .msg);
                }
}
display();

//catch execute
function displayError(){
    try{
        console.log(myvalue);
       }
       catch(error){
        console.log(error.message); // here executes catch. error have inbuild variable message.

       }

}
displayError();