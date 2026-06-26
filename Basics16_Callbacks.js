// fucntions can be passed as the parameters of another fucntion then such function is known as callback function.
function greet(name,callback){ // 'callback'- function name be any.any name can use here
    console.log("Hello.."+ name);
    callback();
}
function callme(){
    console.log("I am a callback function");
    

}
greet("Varsha",callme); //callme is the callback function
