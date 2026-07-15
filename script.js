const allbtns = document.querySelectorAll('button');
const display = document.getElementById('display-text');

let operators = ["+", "-", "*", "/","%"];
let flag = 0;
allbtns.forEach((eachButton) => {
    eachButton.addEventListener('click', () => {
        let valueOfButton = eachButton.textContent;
        if(display.value === "Infinity"){
             if(valueOfButton === "AC" || valueOfButton === "⌫"||valueOfButton === '00'  || valueOfButton ==='='){
                display.value = "0";
                flag = 0;
                return;
            }
            if(operators.includes(valueOfButton)){
                display.value = "0" + valueOfButton;
                flag = 0;
                return;
            }
            display.value = valueOfButton;
            flag = 0;
            return;
        }

        if(flag == 1){
            if(valueOfButton === "AC" || valueOfButton === "⌫"||valueOfButton === '00'|| valueOfButton ==='='){
                display.value = "0";
                flag = 0;
                return;
            }
            if(!operators.includes(valueOfButton)) {
                display.value = valueOfButton;
            } else{
                display.value += valueOfButton;
            }
            flag = 0;
            return;
        }


        if (valueOfButton === '⌫' || valueOfButton === 'AC' ||valueOfButton ==='='||valueOfButton === '00') {
            if(valueOfButton ==='AC'){
                display.value = "0";
            }else if(valueOfButton === '⌫'){
                if(display.value !== "0"){
                    display.value = display.value.slice(0, -1);
                    if(display.value.length === 0){
                        display.value = "0"
                    }
                }
            }
            else if(valueOfButton === '='){
                display.value = eval(display.value)
                flag = 1;
            }
            else{
                if(display.value !== "0"){
                    display.value += valueOfButton;
                }
                if(display.value.length === 0){
                    display.value = "0"
                }
                else{
                    display.value = "0";
                }
            }
        }

        else {
            if ((valueOfButton === '%' || valueOfButton === '*' || valueOfButton === '/') && display.value.trim() === "0") {
                display.value += valueOfButton;
            }
            if(display.value === "0") {
                display.value = valueOfButton;
            }

            else{
                let lastChar = display.value[display.value.length - 1];
                if ( operators.includes(valueOfButton) && operators.includes(lastChar)) {
                    display.value = display.value.slice(0, -1) + valueOfButton;
                }else {
                    display.value += valueOfButton;
                }
            }
        }
    });
});

