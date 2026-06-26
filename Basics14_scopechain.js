let name="Varsha" //global scope
function displaymarks(){
    let marks=90; // outer scope
    function show(){
        let age=15; // inner scope
        console.log("Studentname:"+name);
        console.log("Studentage:"+age);
        console.log("Studentmarks:"+marks);
    }
    show();
}
displaymarks();