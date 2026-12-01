// string methods ---------------
// let userName = "Sahan";
// console.log(userName.charAt(0));
// console.log(userName.indexOf("a"));
// console.log(userName.lastIndexOf("a"));
// console.log(userName.length);
// console.log(userName.trim());
// console.log(userName.toLocaleUpperCase());
// console.log(userName.toLocaleLowerCase());
// console.log(userName.repeat(5));
// console.log(userName.startsWith(" "));
// console.log(userName.endsWith (" "));





// let phoneNumber = "123-456-7890";
// phoneNumber = phoneNumber.replaceAll("-", "/");
// console.log(phoneNumber);

// phoneNumber = phoneNumber.padStart(15, "0");
// console.log(phoneNumber);

// phoneNumber = phoneNumber.padEnd(20, "0");
// console.log(phoneNumber);




// ---------------------------------------------------

// string slicing 

// String.slice(startTransition, end)
// const fullName = "Sahan Rashmika";
// let firstName = fullName.slice(0, 5);
// let lastName = fullName.slice(6, 14)
// console.log(firstName);
// console.log(lastName);
// let firstName = fullName.slice(0, fullName.indexOf(" "));
// let lastName = fullName.slice(fullName.indexOf(" "));
// console.log(firstName);
// console.log(lastName);

// const email = "sahan@gmail.com";
// let userName = email.slice(0, email.indexOf("@"));
// console.log(userName);



// --------------------------------------------------------
// Method Chaining = Calling one method after another

// this is a long method -----
// let userName = window.prompt("Enter your username:");
// userName = userName.trim();
// let letter = userName.charAt(0);
// letter = letter.toUpperCase();
// let extraChars = userName.slice(1);
// extraChars = extraChars.toLocaleLowerCase();
// userName = letter + extraChars;
// console.log(userName);

// Method Chaining
// let userName = window.prompt("Enter your username:");
// userName = userName.trim().charAt(0).toUpperCase() + userName.trim().slice(1).toLowerCase();
// console.log(userName);


// Practice Questions ---
// let userName = "  Sahan  ";
// let removeSpace = userName.trim();
// let upperCase = removeSpace.toUpperCase();
// console.log(removeSpace);
// console.log(upperCase);

// let userName = "SAHAN";
// let lowerCase = userName.toLowerCase();
// console.log(lowerCase);

// let fullName = "Sahan";
// let getFirst = fullName.charAt(0);
// console.log(getFirst);

// let fullName = "Sahan";
// let lastLetter = fullName.charAt(fullName.length - 1);
// console.log(lastLetter);

// let message = "Hello World";
// let length = message.length;
// console.log(length);

// let fullName = "Sahan Rashmika";
// let firstName = fullName.slice(0, 5);
// console.log(firstName);

// let fullName = "Sahan Rashmika";
// let lastName = fullName.slice(6)
// console.log(lastName);

// let email = "sahan@gmail.com";
// let userName = email.indexOf("@");
// console.log(userName);


// let email = "sahan@gmail.com";
// let userName = email.slice(0, email.indexOf("@"))
// console.log(userName);



// let userName = "  sahan  ";
// console.log(userName.trim().toUpperCase());

// let userName = "Rashmika";
// console.log(userName.charAt(0));

// let fullName = "Sahan Rashmika";
// console.log(fullName.length);

// let fullName = "Sahan Rashmika";
// console.log(fullName.slice(6));


// let email = "sahan@gmail.com";
// console.log(email.slice(0, email.indexOf("@")));






// Exercises 
// 1
// let productPrice = window.prompt("Enter product price");
// let productQuantity = window.prompt("Enter product quantity");
// let productPrice01 = Number(productPrice);
// let productQuantity01 = Number(productQuantity);
// let subtotal = productPrice01 * productQuantity01;
// let discount ;
// if(subtotal >= 5000){
//     discount = (subtotal/100) * 10;
// } else {
//     discount = 0;
// }
// let finalSubtotal = subtotal - discount;
// console.log(`Total price is ${finalSubtotal}`)



// 2
// const basicSalary = Number(window.prompt("Enter your basic salary"));
// const attendanceBonus = Number(window.prompt("Enter your attendance bonus"));
// let companyBonus;
// if (basicSalary >= 50000) {
//     companyBonus = 5000;
// } else {
//     companyBonus = 2000;
// }
// const finalSalary = basicSalary + attendanceBonus + companyBonus;
// console.log(`Final Salary: Rs. ${finalSalary}`);



// 3
// const age = Number(window.prompt("Enter your age"));
// console.log(`Your age is : ${age}`);


// 4
// const price = Number(window.prompt("Price"));
// const quantity = Number(window.prompt("quantity"));
// const total = price * quantity;
// console.log(`Total price: ${total}`);


// 5
// const age = Number(window.prompt("Age"));
// let ticketPrice = 0 ;
// if(age < 12){
//     ticketPrice = 300;
// }else if (age >= 12 && age <= 59){
//     ticketPrice = 600;
// } else {
//     ticketPrice = 400;
// }
// console.log(`Total Price: RS. ${ticketPrice}`);



// 6
// const amount = 3000; 
// let delivery ;
// if(amount >= 5000){
//     delivery = 0;
// } else {
//     delivery = 350;
// }
// let finalAmount = amount + delivery;
// console.log(`Order Amount: ${amount}`);
// console.log(`Delivery Fee: ${delivery}`);
// console.log(`Final Amount: ${finalAmount}`);



// 7
// const username = "admin";
// const password = "123";
// let message = "";
// if (username === "admin" && password === "1234"){
//     message = "Login Successful";
// }else {
//     message = "Invalid Username or Password";
// }
// console.log(message);


// 8
// const paymentMethod = "cash";
// let message = "";
// switch (paymentMethod) {
//     case "card":
//         message = "Paying with Credit/Debit Card";
//         break;
//     case "cash":
//         message = "Cash on Delivery";
//         break;
//     case "bank":
//         message = "Bank Transfer";
//         break;
//     default:
//         message = "Invalid Payment Method";
//         break;
// }
// console.log(message);



// 9
// const userName = "  SaHaN  ";
// console.log(userName.trim().toUpperCase());


// 10
// const email = "  Sahan@GMAIL.COM  ";
// console.log(email.trim().toLowerCase());


// 11
// const fullName = "  Sahan Rashmika Weerasinghe  ";
// console.log(fullName.trim().slice(0, 5).toUpperCase());


// 12 
// const email = "  Sahan.Weerasinghe@GMAIL.COM  ";
// console.log(email.trim().slice(0, email.trim().indexOf("@")).toLowerCase());


// 13
// const review = "This product is very good";
// console.log(review.length);


// 14 
// const customerName = "Kasun";
// console.log(customerName.charAt(0));


// 15
// const password = "Sahan123";
// let message = "";
// if (password.length >= 8){
//     message = "Strong Enough";
// } else {
//     message = "Too Short"; 
// }
// console.log(message);



// 16
// const salary = 60000;
// const performance = "good";
// let bonus ;
// switch (performance) {
//     case "excellent":
//         bonus = (salary/100)*20;
//         break;
//     case "good":
//         bonus = (salary/100)*10;
//         break;
//     case "average":
//         bonus = (salary/100)*5;
//         break;
//     default:
//         bonus = 0;
//         break;
// }
// let finalSalary = salary + bonus ;
// console.log(`Basic Salary: Rs. ${salary}`);
// console.log(`Bonus Amount: Rs. ${bonus}`);
// console.log(`Final Salary: Rs. ${finalSalary}`);



// 17
// const orderAmount = 12000;
// const customerType = "premium";
// let discount = 0;
// switch (customerType) {
//     case "premium":
//         discount = (orderAmount/100)*20;
//         break;
//     case "regular":
//         discount = (orderAmount/100)*10;
//         break;
//     case "guest":
//         discount = 0;
//         break;
//     default:
//         break;
// }
// const finalAmount = orderAmount - discount;
// console.log(`Order Amount: Rs. ${orderAmount}`);
// console.log(`Discount Amount: Rs. ${discount}`);
// console.log(`Final Amount: Rs. ${finalAmount}`);



// 18
// const username = "Sahan";
// const email = "sahan@gmail.com";
// const password = "Sahan123";
// const confirmPassword = "Sahan123";
// const termsAccepted = true;
// let message = " ";

// if (username.trim().length > 0 && email.includes("@") && password.length >= 8 && password === confirmPassword && termsAccepted){
//     message = "Registration Successful!";
// }else {
//     message = "Please check your details!";
// }
// console.log(message);





