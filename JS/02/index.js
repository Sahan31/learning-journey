// Type conversion --------------------
// let age = 25;
// age = Number(age);
// age += 1;
// console.log(age, typeof age);


// let x = "pizza";
// let y = "pizza";
// let z = "pizza";

// x = Number(x);
// y = String(y);
// z = Boolean(z);

// console.log(x, typeof x);
// console.log(y, typeof y);
// console.log(z, typeof z);


// -----------------------------------------------------------------------------

// const ------------- 
// const pi = 3.14159;
// let radius;
// let circumference ;
// radius = window.prompt("Enter the radius of a circle");
// radius = Number(radius);
// circumference = 2 * pi * radius;
// console.log(circumference);

// const pi = 3.14159;
// document.getElementById("but01").onclick = function () {
//     const radius = Number(document.getElementById("input01").value) ;
//     const circumference = 2 * pi * radius;
//     document.getElementById("result").textContent = circumference;
// }


// const pi = 3.14159;
// document.getElementById("bt1").onclick = function () {
//     const radius = Number(document.getElementById("in1").value) ;
//     const area = pi * radius * radius;
//     document.getElementById("result").textContent = `${area} cm`;
// }



// Math object ----------------------
// let radius = 7 ;
// const area = Math.PI * Math.pow(radius, 2);
// const circumference = 2 * Math.PI * radius;
// console.log(area);
// console.log(circumference);



// Random number generator ----------------
const min = 50;
const max = 100;
let randomNum = Math.floor(Math.random()* (max - min)) + min;
console.log(randomNum);


