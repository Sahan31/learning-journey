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
// const min = 50;
// const max = 100;
// let randomNum = Math.floor(Math.random()* (max - min)) + min;
// console.log(randomNum);


// -----------------------------------------------------
// if statements --------------------------------------
// let age = 19;
// if (age >= 18) {
//     console.log("You are old enough to enter this site");
// } else {
//     console.log("You are not old enough to enter this site");
// }


// let isStudent = true;
// if (isStudent){
//     console.log("You are a student!")
// } else {
//     console.log("You are not a student!")
// }


// let age = 18;
// let hasLicense = true;

// if(age >= 18){
//     console.log("You old enough to drive");

//     if (hasLicense){
//         console.log("You have your license")
//     }else {
//         console.log("You dont have your lisence")
//     }
// } else {
//     console.log("You are not old enough to drive");
// }



// let age = 0;
// if (age > 100){
//     console.log("You are too old to enter this site")
// } else if (age === 0){
//     console.log("You cant enter you were just born")
// }
// else if (age >= 18) {
//     console.log("You are old enough to enter this site");
// } else if (age < 0){
//     console.log("Your age cant be below 0");
// } 
// else {
//     console.log("You are not old enough to enter this site");
// }



// const clickButton = document.getElementById("button01");
// const showResult = document.getElementById("result");

// clickButton.onclick = function () {
//     let enterResult = document.getElementById("myInput").value ;
//     showResult.textContent = `Your age is ${enterResult}`;
// }


// Voting Eligibility Checker 
// const checkAge = document.getElementById("checkBtn");
// let resultShow = document.getElementById("result");

// checkAge.onclick = function () {
//     let userAge = document.getElementById("userAge").value;
//     if(userAge >= 18) {
//         resultShow.textContent = `You are eligible to vote`
//     } else {
//         resultShow.textContent = `You are not eligible to vote`
//     }
// }



// Student Grade Calculator
// const checkGrade = document.getElementById("checkGrade");
// const showName = document.getElementById("showName");
// const showMarks = document.getElementById("showMarks");
// const showGrade = document.getElementById("showGrade");

// checkGrade.onclick = function () {
//     const studentName = document.getElementById("studentName").value;
//     const marks = document.getElementById("marks").value;
//     showName.textContent = studentName;
//     showMarks.textContent = marks;

//     if(marks >=75){
//         showGrade.textContent = "A";
//     } else if (marks >= 65){
//         showGrade.textContent = "B";
//     }else if (marks >= 50){
//         showGrade.textContent = "C";
//     }else if (marks >= 35){
//         showGrade.textContent = "S";
//     } else {
//         showGrade.textContent = "F";
//     }

// }




// Employee Bonus Calculator
const calculateBonus = document.getElementById("calculateBonus");
const showEmployee = document.getElementById("showEmployee");
const showSalary = document.getElementById("showSalary");
const showExperience = document.getElementById("showExperience");
const showBonus = document.getElementById("showBonus");
const showTotal = document.getElementById("showTotal");


calculateBonus.onclick = function () {
    const employeeName = document.getElementById("employeeName").value;
    const salary = Number(document.getElementById("salary").value);
    const experience = Number(document.getElementById("experience").value);

    let bonusAmount = 0;
    
    showEmployee.textContent = employeeName;
    showSalary.textContent = salary;
    showExperience.textContent = experience;

    if (experience >= 5){
        bonusAmount = (salary /100)*20;
    } else if (experience === 4 || experience === 3){
        bonusAmount = (salary /100)*10;
    } else if (experience === 1 || experience === 2){
        bonusAmount = (salary /100)*5;
    } else {
        bonusAmount = 0;
    }
    let totalSalary01 = salary + bonusAmount;
    showTotal.textContent = totalSalary01;

}






