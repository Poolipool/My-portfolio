const num1=document.getElementById("num1");
const num2=document.getElementById("num2");
const result=document.getElementById("result");


const addBtn=document.getElementById("add-btn");
const subBtn=document.getElementById("sub-btn");
const mulBtn=document.getElementById("mul-btn");
const divBtn=document.getElementById("div-btn");


addBtn.addEventListener("click",function(){
    result.textContent=Number(num1.value)+Number(num2.value);
});

subBtn.addEventListener("click",function(){
    result.textContent=Number(num1.value)-Number(num2.value);
});

mulBtn.addEventListener("click",function(){
    result.textContent=Number(num1.value)*Number(num2.value);
});
divBtn.addEventListener("click",function(){
    result.textContent=Number(num1.value)/Number(num2.value);
});

