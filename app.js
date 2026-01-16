const buttons = document.querySelectorAll('input[type = "button');
const display = document.querySelector('form .display input');
const forms = document.querySelector('form');

let isCalculated = false;
buttons.forEach(button =>{
    button.addEventListener("click", ()=>{
        console.log(button.value);
        inputHandel(button.value);

    })
})


forms.addEventListener("submit", (e)=>{
    e.preventDefault();

})

document.addEventListener("keydown", (e)=>{
    const key = e.key;
    console.log(key);


})

document.addEventListener("keydown" , (event)=>{
    const key = event.key;

    if(key === "Enter"){
        inputHandel("=");
    }else if(key === "Backspace"){
        inputHandel("DE");
    }else if(key === "Escape"){
        inputHandel("AC")

    }else if("0123456789./*-+".includes(key)){
        console.log(key)
        inputHandel(key);
    }

})


function inputHandel(value){

    if(value === "AC"){
        display.value = "";
        isCalculated = false;

    }else if(value === "DE"){
        display.value = display.value.slice(0 , -1);

    }else if(value === "="){

        try{
            display.value = eval(display.value);
            isCalculated = true;
        }catch{
            display.value = "Error"
            isCalculated = false;
        }
    }else{
        if(isCalculated){
            display.value = "";
            isCalculated = false;
        }

        display.value += value;
        
  }
}