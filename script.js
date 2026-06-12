const display = document.getElementById("display");
const history = document.getElementById("history");

/* Add Value */

function append(value){

    if(display.value === "Error"){
        display.value = "";
    }

    display.value += value;
}

/* Clear */

function clearDisplay(){

    display.value = "";
    history.textContent = "";
}

/* Delete */

function deleteLast(){

    display.value =
    display.value.slice(0,-1);
}

/* Calculate */

function calculate(){

    try{

        const expression = display.value;

        const result =
        eval(expression);

        history.textContent =
        expression + " =";

        display.value = result;

    }
    catch{

        display.value = "Error";
    }
}

/* Keyboard Support */

document.addEventListener("keydown",(e)=>{

    const key = e.key;

    if(
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%"
    ){
        append(key);
    }

    else if(key === "Enter"){
        calculate();
    }

    else if(key === "Backspace"){
        deleteLast();
    }

    else if(key === "Escape"){
        clearDisplay();
    }
});

/* Prevent Typing */

display.addEventListener(
    "keydown",
    (e)=>e.preventDefault()
);