// 1
// const taxRate = 0.08;
// let calculate = document.getElementById("bt1");
// let showPrice = document.getElementById("p1")
// let finalPrice = 0 ;

// calculate.onclick = function () {
//     let price = Number(document.getElementById("in1").value);
//     finalPrice = price + price * taxRate;
//     showPrice.textContent = `Rs. ${finalPrice.toFixed(2)}`;
// }


// 2
// let calculate = document.getElementById("bt2");
// let result = document.getElementById("p2");
// const tax = 12;

// calculate.onclick = function (){
//     let userInput = Number(document.getElementById("in2").value);
//     let finalPrice = userInput + (userInput/100 * tax);
//     result.textContent = `Total Payable: Rs. ${finalPrice.toFixed(2)}`;
// }


// 3
// const userInput = document.getElementById("in3");
// const calculate = document.getElementById("bt3");
// const result01 = document.getElementById("p1");
// const result02 = document.getElementById("p2");

// calculate.onclick = function () {
//     const radius = Number(userInput.value);
//     const circumference = 2 * Math.PI * radius;
//     const area = Math.PI * (radius * radius);
//     result01.textContent = `Circumference: ${Math.round(circumference)}m`;
//     result02.textContent = `Area: ${Math.round(area)}sq.m`;
// }


// 4
// let valueShow = document.getElementById("value");
// let value = 0
// const increase = document.getElementById("bt1");
// const decrease = document.getElementById("bt2");
// const reset = document.getElementById("bt3");

// increase.onclick = function () {
//     if (value < 20 ){
//         value += 1;
//         valueShow.textContent = value;
//     } else {
//         valueShow.textContent = `You cant go over 20`;
//     }
    
// }
// decrease.onclick = function () {
//     if (value > 0 ){
//         value -= 1;
//         valueShow.textContent = value;
//     } else {
//         valueShow.textContent = `You cant go under 0`;
//     }
// }
// reset.onclick = function () {
//     value = 0;
//     valueShow.textContent = value;
// }



// 5
// let ageInput = document.getElementById("age");
// let calculate = document.getElementById("calculate");
// let message = document.getElementById("message");
// calculate.onclick = function () {
//     if (ageInput.value === ""){
//         message.textContent = "Please enter your age";
//     } else {
//         let age = Number(ageInput.value);
   
        
//     if(age >= 18){
//         message.textContent = "Access Granted";
//     } else {
//         message.textContent = "Access Denied";
//     }
// }
// };


// 6
// let terms = document.getElementById("terms");
// let subscribe = document.getElementById("subscribe");
// let register = document.getElementById("register");
// let message = document.getElementById("message");
// register.onclick = function () {
//     if (!terms.checked){
//         message.textContent = "You must agree to the Terms & Conditions";
//     } else if (terms.checked && subscribe.checked){
//         message.textContent = "Registration Successful! Subscribed to newsletter.";
//     } else {
//         message.textContent = "Registration Successful!";
//     }
// };



// 7
// const total = document.getElementById("total");
// const promo = document.getElementById("promo");
// const apply = document.getElementById("apply");
// const result = document.getElementById("result");
// apply.onclick = function (){
//     const promoCode = promo.value.toUpperCase();
//     const totalPrice = Number(total.value);
//     if (promoCode === "SAVE20" && totalPrice  >= 5000){
//         let discount = (totalPrice/100)*20;
//         let finalTotal = totalPrice - discount;
//         result.textContent = `Discount Applied! Final Total: Rs. ${finalTotal.toFixed(2)}`;

//     }else {
//         result.textContent = `Invalid promo code or minimum spend not met.`;  
//     }
// };



// 8
// const passwordShow = document.getElementById("password");
// const checkPasswordBtn = document.getElementById("checkPassword");
// const messageShow = document.getElementById("message");
// checkPasswordBtn.onclick = function () {
//     let password = passwordShow.value ;
//     if (password.length < 8){
//         messageShow.textContent = "Weak: Password must be at least 8 characters.";
//     } else if (password.includes(" ")){
//         messageShow.textContent = "Invalid: Password cannot contain spaces."; 
//     } else {
//         messageShow.textContent = "Strong Password!"; 
//     }
// };


// 9
// const emailInput = document.getElementById("email");
// const extractBtn = document.getElementById("extract");
// const userNameShow = document.getElementById("userNameShow");
// const domainShow = document.getElementById("domainShow");
// const invalid = document.getElementById("invalid");
// extractBtn.onclick = function () {
//     let email = emailInput.value ;
//     if (email.includes("@")){
//         const atIndex = email.indexOf("@")
//         let userName = email.slice(0, atIndex);
//         userNameShow.textContent = `Username: ${userName}`;
//         let domain = email.slice(atIndex + 1);
//         domainShow.textContent = `Domain: ${domain}`;
//     } else {
//         invalid.textContent = "Invalid email address!";
//     }
// }



// String Methods ------------------
// let word = "SriLanka";
// console.log(word.length);

// let city = "kandy";
// console.log(city.toUpperCase());

// let messyText = "   Hello Sahan   ";
// console.log(messyText.trim());

// let url = "[https://google.com](https://google.com)";
// console.log(url.includes("https"));

// let phone = "077-1234567";
// console.log(phone.indexOf("-"));
// console.log(phone.slice(0, 3));
// console.log(phone.slice(4));

// let price = "Rs. 5000";
// console.log(price.replace("Rs.", "LKR"));

// let fullName = "Sahan Rashmika";
// let parts = fullName.split(" ");
// console.log(parts[0]);
// console.log(parts[1]);


// let fileName = "profile_pic.jpg";
// console.log(fileName.endsWith(".jpg"));
// console.log(fileName.startsWith("profile"));

// let csv = "Apple,Banana,Mango";
// let pats01 = csv.split(",")
// console.log(pats01[1]);

// let code = "SL-9942";
// console.log(code.startsWith("SL-"));

// let doc = "report_final.pdf";
// console.log(doc.endsWith(".pdf"));

// let tag = "#JavaScript";
// console.log(tag.slice(1));

// let product = "  iphone 15 pro  ";
// console.log(product.trim().toUpperCase());




// 1
// const orderInput = document.getElementById("order");
// const clickBtn = document.getElementById("click");
// const resultShow = document.getElementById("result");
// clickBtn.onclick = function () {
//     const orderInput01 = orderInput.value.trim().toUpperCase();
//     if (orderInput01.startsWith("ORD-") && orderInput01.length === 8){
//       const orderNumber = orderInput01.slice(4);
//       resultShow.textContent = `Tracking Order #${orderNumber}`;  
//     } else {
//         resultShow.textContent = `Invalid Order ID! Format must be ORD-XXXX`;  
//     }
// }





