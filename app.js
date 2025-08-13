const buttons = document.querySelectorAll('.button');
const display = document.querySelector('.display');
/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/
let firstValue = 0;
let secondValue = 0;
let currentOperation = null;
let operatorEqualToClicked = false;
let result = 0;
/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    if (event.target.classList.contains('number')) {
        //console.log("cuurentOperation = ",currentOperation);        
      if (currentOperation === null) {
        firstValue = parseFloat(event.target.innerText);
        display.innerText = firstValue;
      } else {
        secondValue = parseFloat(event.target.innerText);
        display.innerText = secondValue;
      }
    }

    if (event.target.classList.contains('operator')) {
      currentOperation = event.target.innerText;
      //console.log("operation = ",currentOperation);  

      if (currentOperation === "C") {
        firstValue = 0;
        secondValue = 0;
        currentOperation = null;
        display.innerText = "0";
      }else{
        display.innerText = currentOperation;
      }
    }
    
    if (event.target.classList.contains('equals')) {
        if(currentOperation === "+"){
            result = firstValue + secondValue;
        }
        else if(currentOperation === "-"){
            result = firstValue - secondValue;
        }
        else if(currentOperation === "*"){
            result = firstValue * secondValue;
        }
        else if(currentOperation === "/"){
            if(secondValue === 0){
                alert('Cannot divide by zero');
            }
            else{
                result = firstValue / secondValue;
            }            
        }
        //console.log("result = ",parseFloat(result));
        display.innerText = result;
    }
  });
});

/*-------------------------------- Functions --------------------------------*/
