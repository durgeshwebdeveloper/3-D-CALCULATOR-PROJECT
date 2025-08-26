
let outputscreen = document.getElementById("outputscreen");
function display(num){
    outputscreen.value += num 
}
function calculate(){
    try{
    outputscreen.value = eval(outputscreen.value);
}
catch(err){
    alert("Invalid")
}
}
function del(){
    outputscreen.value = "";
}
function Clear(){
    outputscreen.value = outputscreen.value.slice(0,-1)
}



