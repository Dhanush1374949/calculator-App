

let display = document.getElementById("display");
console.log(display)

export function appendToy(value) {
    display.value+= value;
}



let btnE=document.getElementById("equal").onclick = () => {
    try {
        display.value = eval(display.value);
    } catch (e) {
        display.style.backgroundColor="red"
        display.value = "illegal action !";
    }
};


let btnC=document.getElementById("clear").onclick = () => {
    display.value = "";
};










