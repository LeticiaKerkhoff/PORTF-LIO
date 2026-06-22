const button = document.querySelector("#theme");

button.addEventListener("click",()=>{

document.body.classList.toggle("light");


if(document.body.classList.contains("light")){

button.innerHTML="☀";

}else{

button.innerHTML="☾";

}

});