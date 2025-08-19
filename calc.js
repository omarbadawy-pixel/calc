let firstNumber = '';
let secondNumber = '';
let operator = '';
let displayNumber = '0';

let currentDisplay = document.getElementById('current-operand');
let previousDisplay = document.getElementById('previous-operand');

// Add event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Number buttons
    document.querySelectorAll('[data-number]').forEach(button => {
        button.addEventListener('click', () => addNumber(button.dataset.number));
    });

    // Operator buttons
    document.querySelectorAll('[data-action="operator"]').forEach(button => {
        button.addEventListener('click', () => setOperator(button.dataset.operator));
    });

    // Clear button
    document.querySelector('[data-action="clear"]').addEventListener('click', clearAll);

    // Delete button
    document.querySelector('[data-action="delete"]').addEventListener('click', deleteNumber);

    // Equals button
    document.querySelector('[data-action="equals"]').addEventListener('click', calculate);
});


function Update()
{
    if(displayNumber)
    {
        currentDisplay.textContent=displayNumber;
    }
   
    if(previousDisplay)
    {
        if(firstNumber && operator)
        {
            previousDisplay.textContent=firstNumber+' '+operator;

        }
        else {
            previousDisplay.textContent='';
        }
    }
  
}

function addNumber(number)
{
    if(displayNumber == '0' && displayNumber == '.')
    {
        displayNumber = number;
    }
     
    else {
        if(number == '.' && displayNumber.includes('.'))
        {
           return false;
        }

     displayNumber+=number;

     Update();

    }
}

function clearAll()
{
    firstNumber = '';
    secondNumber = '';
    operator = '';
    displayNumber = '0';
    Update();
}


function deleteNumber()
{
   if(displayNumber.length === 1)
   {
        displayNumber = '0';
   }
   else {
        displayNumber = displayNumber.slice(0, -1);
   }
   Update();
}


function setOperator(op) {
    if (displayNumber === '') return;
    
    if (firstNumber === '') {
        firstNumber = displayNumber;
    } else if (operator) {
        calculate();
        firstNumber = displayNumber;
    }
    
    operator = op;
    displayNumber = '';
    Update();
}

function calculate() {
    if(!firstNumber || !operator || displayNumber === '')  return false;
   
    secondNumber = displayNumber;
    let num1 = parseFloat(firstNumber);
    let num2 = parseFloat(secondNumber);
    let result;

    switch(operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '×':
            result = num1 * num2;
            break;
        case '÷':
            result = num2 !== 0 ? num1 / num2 : 'Error';
            break;
        default:
            return;
    }

    displayNumber = result.toString();
    firstNumber = '';
    secondNumber = '';
    operator = '';
    Update();
}
     
   displayNumber = result.toString();
    firstNumber='';
   secondNumber='';
   operator='';
   Update();


function chooseOperator(op)
{
    if(displayNumber == '0')  return;
    if(firstNumber && operator && secondNumber)
    {
        calculate();
    }
    firstNumber = displayNumber;
    operator=op;
    displayNumber = '0';
    Update();

}

function handleButtonClick(button){
 
    let action= button.dataset.action;
    let number=button.dataset.number;
    let operator =button.dataset.operator;
    
    if(action ='clear')
    {
        clear();

    }
    else if(action ='delete')
    {
        deleteNumber();

    }
   
    else if(action ='equal')
    {
        calculate();

    }

    else if(action ='operator')
    {
       chooseOperator(operator);

    }

    else if(number !== undefined)
    {
        addNumber(number);
    }

   button.style.tranform='scale(0.95)';

    setTimeout(

        ()=>
        {
            button.style.transform='scale(1)';

        } , 100
    )

}



document.addEventListener('click'  , (event)=>{
    console.log(event);
if(event.target.classList.contains('btn'))
{
    handleButtonClick(event.target);
}
})


document.addEventListener('keydown' , (event)=>{
  
    if(event.key >= '0' && event.key <= '9' || event.key === '.')
    {
        addNumber(event.key);
    }
    else if(event.key == '+')
    {
        chooseOperator('+');
    }
    else if(event.key == '-')
    {
        chooseOperator('-');
    }
    else if(event.key == '*')
    {
        chooseOperator('*');
    }
    else if(event.key == '/')
    {
        chooseOperator('/');
    }
    else if (event.key == 'Enter' || event.key == '=')

    {
        calculate();
    }
    else if (event.key =='Escape')
    {
        clear();

    }
    else if(event.key =='Backspace')
    {
        deleteNumber();
    }
})

document.addEventListener('DOMContentLoaded' , ()=>{
    let calculator=document.querySelector('.calculator');
    if(calculator)
    {
        calculate.style.opacity='0';
        calculator.style.transform='translateY(20px)';

    }
    setTimeout(()=>{
        calculator.style.opacity='1';
        calculator.style.transform='translateY(0)';

    }, 100)
     
})
document.addEventListener('DOMContentLoaded', () => {
    // Number buttons
    document.querySelectorAll('[data-number]').forEach(button => {
        button.addEventListener('click', () => addNumber(button.dataset.number));
    });

    // Operator buttons
    document.querySelectorAll('[data-action="operator"]').forEach(button => {
        button.addEventListener('click', () => setOperator(button.dataset.operator));
    });

    // Clear button
    document.querySelector('[data-action="clear"]').addEventListener('click', clearAll);

    // Delete button
    document.querySelector('[data-action="delete"]').addEventListener('click', deleteNumber);

    // Equals button
    document.querySelector('[data-action="equals"]').addEventListener('click', calculate);
});