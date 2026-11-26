// dice roll 
let result01 = document.getElementById("label1");
let result02 = document.getElementById("label2");
let result03 = document.getElementById("label3");
let min = 1;
let max = 6;
let clickButton = document.getElementById("rollButton");

clickButton.onclick = function () {
    let randomNum1 = Math.floor(Math.random() * max) + min;
    let randomNum2 = Math.floor(Math.random() * max) + min;
    let randomNum3 = Math.floor(Math.random() * max) + min;
    result01.textContent = randomNum1;
    result02.textContent = randomNum2;
    result03.textContent = randomNum3;

}




// Lucky Number Generator
const clickButton01 = document.getElementById("generateNum");
const resultNew = document.getElementById("randomNumber");
let minimumValue = 1 ;
let maximumValue = 100;

clickButton01.onclick = function () {
    let ranNumber = Math.floor(Math.random()*maximumValue) + minimumValue;
    resultNew.textContent = ranNumber;
}
