const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn") ;

let input = "";

buttons.forEach(function(button){

  button.addEventListener("click",function(){
    
    let value = button.innerText;

    if(button.id === "clear"){
      input = "";
      display.value= "";
    }

    else if(button.id === "backspace"){
    input = input.slice(0,-1);
    display.value = input;
    }

    else if(button.id ==="equals"){
      try{
     input = eval(input);
     display.value = input;
    }
    catch{
      display.value = "Error";

    }
  }
  else{
    input = input + value;
    display.value = input;
  }
    


  })
})



