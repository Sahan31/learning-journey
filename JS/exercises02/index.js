// 1
// const distance = document.getElementById("distance");
// const kmPerLiter = document.getElementById("kmPerLiter");
// const calculate = document.getElementById("calculate");
// const result = document.getElementById("result");
// const literPrice = 310;
// calculate.onclick = function () {
//     const distance01 = Number(distance.value);
//     const kmPerLiter01 = Number(kmPerLiter.value);
//     if (distance01 === "" || kmPerLiter01 === "" || distance01 <= 0 || kmPerLiter01 <= 0){
//         result.textContent = `Please enter valid positive numbers!`;
//     } else {
//         const wantLiter = distance01 / kmPerLiter01 ;
//         const total = wantLiter * literPrice;
//         result.textContent = `Fuel Needed: ${wantLiter.toFixed(2)}L | Total Cost: ${total.toFixed(2)}`;
//     }

// }


// 2
// const ageInput = document.getElementById("ageInput");
// const ticketCountInput = document.getElementById("ticketCountInput");
// const calculate = document.getElementById("calculate");
// const result = document.getElementById("result");
// calculate.onclick = function () {
//     const ageVal = ageInput.value;
//     const ticketVal = ticketCountInput.value;

//     const age = Number(ageVal);
//     const ticketCount = Number(ticketVal);

//     if (ageVal === "" || ticketVal === "" || age < 0 || ticketCount < 1) {
//         result.textContent = "Please enter a valid age and ticket count!";
//     } else {
//         let ticketPrice = 0;

//         if (age < 12) {
//             ticketPrice = 500;
//         } else if (age <= 59) {
//             ticketPrice = 1000;
//         } else {
//             ticketPrice = 600;
//         }

//         const total = ticketCount * ticketPrice;
//         result.textContent = `Total for ${ticketCount} tickets: Rs. ${total}`;
//     }
// };




// 3
// const spin = document.getElementById("spin");
// const result = document.getElementById("result");
// spin.onclick = function () {
//     const luckyNUmber = Math.floor(Math.random() * 100) + 1;
//     if (luckyNUmber >= 90){
//         result.textContent = `Lucky Number: ${luckyNUmber} 🎉 JACKPOT! You won 50% OFF!`;
//     } else if (luckyNUmber >= 60 ){
//         result.textContent = `Lucky Number: ${luckyNUmber} 🎉 Great! You won 20% OFF!`;
//     } else {
//         result.textContent = `Lucky Number: ${luckyNUmber} 🙂 You won 5% OFF! Try again tomorrow.`; 
//     }
// }


// 4
// const input = document.getElementById("input");
// const btn = document.getElementById("btn");
// const result = document.getElementById("result");
// btn.onclick = function (){
//     const name = input.value.trim();
//     const name01 = "@" + name.toLowerCase();
//     if(name01.length < 5 || name01.includes(" ") ){
//         result.textContent = `Invalid username! Must be at least 4 characters with no spaces.`;
//     }else {
//         result.textContent = `Your handle is ready: ${name01}`;
//     }
// }
