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
// const calculateBonus = document.getElementById("calculateBonus");
// const showEmployee = document.getElementById("showEmployee");
// const showSalary = document.getElementById("showSalary");
// const showExperience = document.getElementById("showExperience");
// const showBonus = document.getElementById("showBonus");
// const showTotal = document.getElementById("showTotal");


// calculateBonus.onclick = function () {
//     const employeeName = document.getElementById("employeeName").value;
//     const salary = Number(document.getElementById("salary").value);
//     const experience = Number(document.getElementById("experience").value);

//     let bonusAmount = 0;
    
//     showEmployee.textContent = employeeName;
//     showSalary.textContent = salary;
//     showExperience.textContent = experience;

//     if (experience >= 5){
//         bonusAmount = (salary /100)*20;
//     } else if (experience === 4 || experience === 3){
//         bonusAmount = (salary /100)*10;
//     } else if (experience === 1 || experience === 2){
//         bonusAmount = (salary /100)*5;
//     } else {
//         bonusAmount = 0;
//     }
//     let totalSalary01 = salary + bonusAmount;
//     showTotal.textContent = totalSalary01;

// }






// ---------------------------------------------------------
// ternary operator 
// let age = 21;
// let message = age >= 18 ? "You are an adult" : "You are a minor";
// console.log(message);

// let time = 10;
// let greeting = time < 12 ? "Good Morning" : "Good Afternoon";
// console.log(greeting);

// let isStudent = true ;
// let result = isStudent ? "You are a student" : "You are not a student";
// console.log(result);

// let purchaseAmount = 125;
// let discount = purchaseAmount > 100 ? 10 : 0 ;
// console.log(`Your total is : ${purchaseAmount - (purchaseAmount /100) * discount}`) ;





// -------------------------------------------------------
// switch 
// let day = 2;

// switch(day){
//     case 1:
//         console.log("It is Monday");
//         break;
//     case 2:
//         console.log("It is Tuesday");
//         break;
//     case 3:
//         console.log("It is Wednesday");
//         break;
//     case 4:
//         console.log("It is Thursday");
//         break;
//     case 5:
//         console.log("It is Friday");
//         break;
//     case 6:
//         console.log("It is Saturday");
//         break;
//     case 7:
//         console.log("It is Sunday");
//         break;
//     default:
//         console.log(`${day} is not a day`);
// }


// let testScore = 85;
// let letterGrade;

// switch(true){
//     case testScore >= 90:
//         letterGrade = "A";
//         break;
//     case testScore >= 80:
//         letterGrade = "B";
//         break;
//     case testScore >= 70:
//         letterGrade = "C";
//         break;
//     case testScore >= 60:
//         letterGrade = "D";
//         break;
//     default:
//         letterGrade = "F";
// }
// console.log(letterGrade);


// let age = 19;
// let message = age >= 18 ? "Eligible" : "Not Eligible" ;
// console.log(message);


// const checkbox = document.getElementById("checkbox");
// const submit = document.getElementById("submit");
// const result = document.getElementById("result");
// submit.onclick = function () {
//     if (checkbox.checked){
//         result.textContent = "You are subscribed!";
//     } else {
//         result.textContent = "You are not subscribed!";
//     }
// }


// Knowledge Test
// let age = 30;
// let price = age < 12 ? 300 : age < 60 ? 600 : 400 ;
// console.log(price)


// Electricity Status
// let isPowerOn = false ;
// let message = isPowerOn ? "Electricity is available" : "Power cut detected" ;
// console.log(message);


// Simple Calculator
// let firstNumber = 20;
// let secondNumber = 5;
// let operator = "+";
// let result ;

// switch(operator){
//         case "+":
//             result = firstNumber + secondNumber
//             break;
//         case "-":
//             result = firstNumber - secondNumber;
//             break;

//         case "*":
//             result = firstNumber * secondNumber;
//             break;

//         case "/":
//             result = firstNumber / secondNumber;
//             break;

//         default:
//         result = "Invalid Operator";
       
// }
// console.log(result)




// Weather Status
// let temperature = 20 ;
// let message = temperature >= 30 ? "It's a Hot Day" : "It's a Normal Day";
// console.log(message);


// Day Type
// let day = "Saturday";
// switch(day){
//     case "Saturday":
//          console.log("Weekend");
//          break;
//     case "Sunday":
//          console.log("Weekend");
//          break;
//     case "Monday":
//             console.log("Weekday");
//             break;
//     case "Tuesday":
//             console.log("Weekday");
//             break;
//     default :
//             console.log("Invalid Day");
//             break;
// }



// Simple Food Menu
// let foodChoice = 4;
// switch(foodChoice) {
//     case 1 :
//         console.log("Rice and Curry");
//         break;
//     case 2 :
//         console.log("Fried Rice");
//         break;
//     case 3 :
//         console.log("Kottu");
//         break;
//     case 4 :
//         console.log("Noodles");
//         break;
//     default :
//         console.log("Invalid Food Choice");
// }



// Shipping Fee
// let orderAmount = 6000;
// let shippingFee = orderAmount > 5000 ? 0 : 350 ;
// console.log(shippingFee);


// Traffic Light
// let trafficLight = "yellow";
// switch (trafficLight) {
//     case "red":
//         console.log("stop");
//         break;
//     case "yellow": {
//         console.log("wait");
//         break;
//     }
//     case "green":
//         console.log("go");
//         break;
//     default:
//         console.log("Invalid Signal");
//         break;
// }



// Battery Status 
// let batteryLevel = 30 ;
// let message = batteryLevel <= 20 ? "Low Battery" : "Battery OK";
// console.log(message);


// Delivery Status
// let deliveryStatus = "delivered";
// switch (deliveryStatus) {
//     case "pending":
//         console.log("Order is being prepared");
//         break;
//     case "shipped":
//         console.log("Order is on the way");
//         break;
//     case "delivered":
//         console.log("Order delivered");
//         break;
//     case "cancelled":
//         console.log("Order cancelled");
//         break;
//     default:
//         console.log("Unknown Status");
//         break;
// }



// Parking Fee
// let parkingHours = 4;
// let price = parkingHours <= 3 ? 200 : 500 ;
// console.log(price);


// Restaurant Menu
// let menuChoice = 3;
// switch (menuChoice) {
//     case 1:
//         console.log("Burger - Rs. 800");
//         break;
//     case 2:
//         console.log("Pizza - Rs. 1500");
//         break;
//     case 3:
//         console.log("Pasta - Rs. 1000");
//         break;
//     case 4:
//         console.log("Sandwich - Rs. 600");
//         break;
//     default:
//         console.log("Invalid Menu Choice");
//         break;
// }




// Salary Bonus Calculator
// let salary = 80000;
// let yearsOfService = 6;
// let bonusPre = yearsOfService >= 5 ? 20 : 10 ;
// let bonusAmount = ((salary/100)*bonusPre);
// console.log(bonusAmount);


// ATM Transaction
// let transactionType = "deposit";
// switch (transactionType) {
//     case "withdraw":
//         console.log("Withdraw money");
//         break;
//     case "deposit":
//         console.log("Deposit money");
//         break;
//     case "balance":
//         console.log("Check balance");
//         break;
//     case "transfer":
//         console.log("Transfer money");
//         break;
//     default:
//         console.log("Invalid Transaction");
//         break;
// }



// Online Shopping Checkout
// let cartTotal = 12000;
// let isMember = true;
// let deliveryType = "express";
// let discount = cartTotal >= 10000 ? 10 : 0 ;
// let message = isMember ? "Member" : "Regular Customer" ;
// let deliveryFee = 0;
// switch (deliveryType) {
//     case "standard":
//         deliveryFee = 300;
//         break;
//     case "express":
//         deliveryFee = 700;
//         break;
//     case "pickup":
//         deliveryFee = 0;
//         break;   
//     default:
//         console.log("Invalid Delivery Type");
//         break;
// }
// let total = cartTotal - ((cartTotal/100)*discount) + deliveryFee
// console.log(total);