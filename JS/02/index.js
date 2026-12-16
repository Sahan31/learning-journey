// Comparison Operators ------------------
// const agelimit = 18;
// const ticket = false;
// const age = 21 ;
// if (age >= agelimit && ticket){
//     console.log("You can enter")
// } else if (age < agelimit) {
//     console.log("You are underage")
// } else {
//     console.log("You don't have a ticket");
// }


// const cartTotal = 4200;
// const vipMember = true;
// const accVerified = true;
// let message = "";
// if (!accVerified){
//     message = "Please verify your account first.";
// } else if (cartTotal >= 5000 || vipMember){
//     message = "Order placed with FREE shipping!";
// } else {
//     message = "Order placed with Rs. 350 shipping fee.";
// }
// console.log(message);


// const accBalance = 25000;
// const atmBlance = 50000;
// const customerWant = 30000;
// let message = "";
// if (customerWant <= 0){
//     message = "Invalid amount.";
// } else if (customerWant > accBalance){
//     message = "Insufficient account balance.";
// } else if (customerWant > atmBlance){
//     message = "ATM out of cash.";
// } else {
//     message = "Withdrawal successful!";
// }
// console.log(message);


// const studentAttendence = 85;
// const finalScore = 72;
// const fee = true ;
// let message = "";
// if (!fee){
//     message = "Clear your pending fees to get the certificate.";
// } else if (studentAttendence >= 80 && finalScore >= 75){
//     message = "Distinction Certificate Unlocked!";
// } else if (studentAttendence >= 80 && finalScore >= 50){
//     message = "Pass Certificate Unlocked!";
// } else {
//     message = "Certificate not eligible.";
// }
// console.log(message);


// const userPw = true;
// const faildLogin = 2;
// const verification = false;
// let message = "";
// if (faildLogin >= 3){
//     message = "Account locked due to too many attempts.";
// } else if (!userPw){
//     message = "Incorrect password.";
// } else if (!verification){
//     message = "2FA verification required.";
// } else {
//     message = "Welcome to Dashboard!";
// }
// console.log(message);


// const playerLevel = 45;
// const playerHealth = 80;
// const magicKey = false ;
// const teamPlayers = 3
// let message = "";
// if (playerHealth < 50){
//     message = "Heal up before entering the Boss Arena!";
// } else if (playerLevel >= 50 || magicKey && teamPlayers >= 2){
//     message = "Boss Arena Unlocked! Prepare to fight!";
// } else {
//     message = "Locked: Need Level 50+ or Magic Key with 2+ teammates.";
// }
// console.log(message);

// recall ---------------------------

// const followers = 11200;
// const last30DaysViews = 85000;
// const strike = 0;
// let message = "";
// if ((followers >= 10000 || last30DaysViews >= 100000) && strike === 0 ){
//     message = "Monetization Unlocked! Ready to earn.";
// } else {
//     const remainViews = 100000 - last30DaysViews;
//     message = `Not eligible yet. You need ${remainViews} more views.`;
// }
// console.log(message);


// const monthlyData = 40;
// const useData = 43.5;
// const unlimitedNight = false ;
// let message = "";
// if (useData <= monthlyData){
//     message = `Within your monthly data limit.`;
// } else if (!unlimitedNight){
//     const extraCharge = (useData - monthlyData)*150;
//     message = `Data limit exceeded! Extra charge: Rs. ${extraCharge}`;
// }else {
//     message = `Limit exceeded, but covered by Unlimited Night Data.`;
// }
// console.log(message);


// const invoice = "104";
// const databaseNumber = 104;
// const totalItems = 15;
// const perBox = 4;
// let message = "";
// if (invoice === databaseNumber && ((totalItems % perBox) !== 0) ){
//     message = `Exact match with leftover items.`;
// } else {
//     message = `Check invoice type or box count.`;
// }
// console.log(message);


// const passport = true;
// const ticketClass = "business"; 
// const luggageWeight = 28;
// const bannedItems = false;
// let message = "";
// if (!passport || bannedItems){
//     message = `Boarding Denied at Security!`;
// } else if (luggageWeight <= 20 || (ticketClass === "business" && luggageWeight <= 32)){
//     message = `Boarding Approved! Have a safe flight.`;
// }else {
//     message = `Excess baggage fee required.`;
// }



// const monthlyBudget = 80000;
// const expenses = 74000;
// const emergencyfund = true;
// let message = "";
// if (expenses > monthlyBudget){
//     message = `ALERT: You have exceeded your monthly budget!`;
// } else if ((monthlyBudget - expenses) < (monthlyBudget * 0.10) && emergencyfund){
//     message = `WARNING: Low balance and no emergency fund!`;
// } else if (emergencyfund){
//     message = `Heads up: Low monthly balance, but emergency fund is safe.`;
// }else {
//     message = `Budget is on track!`;
// }
// console.log(message);
