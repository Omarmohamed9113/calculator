function val(value){
    document.getElementById("scr").value+=value;
}
function vel(){
    let youssef = document.getElementById("scr");
    youssef.value= youssef.value.slice(0, -1);
}
function delall(){
    document.getElementById("scr").value= " ";
}
function equal(){
    let youssef=document.getElementById("scr");
    try{
        youssef.value=eval(youssef.value);
    } catch (error){
        youssef.value="erorr";
    }
}
function habsh(){
    alert('thank you');
}
