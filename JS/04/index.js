// day 3 
// recall  ------------------------
// const customerDetails = {
//     earning : 85000,
//     creditScore : 680,
//     loan : false
// };
// let message ;
// if (customerDetails.earning < 30000){
//     message = "Rejected: Income too low.";
// } else if (customerDetails.loan){
//     message = "Pending: Manual review required due to existing loan.";
// } else if (!customerDetails.loan && customerDetails.creditScore >= 700){
//     message = "Approved: Best interest rate.";
// } else if (!customerDetails.loan && customerDetails.creditScore >= 650 && customerDetails.creditScore <= 699){
//     message = "Approved: Standard interest rate.";
// } else {
//     message = "Rejected: Credit score too low.";
// }
// console.log(message);



// const newname = "";
// const unreadMessage = 0;
// const online = true;
// const userName = newname !== "" ? newname : "Guest User";
// const unreadMessageShow = unreadMessage > 0 ? `You have ${unreadMessage} new messages` : "All caught up!";
// const Status = online ? "Online" : "Offline";
// console.log(userName);
// console.log(unreadMessageShow);
// console.log(Status);


// const orderStatus = "pending";
// let message;
// switch (orderStatus) {
//     case "pending":
//     case "processing":  
//     message = "Your order is being prepared.";
//         break;

//     case "shipped":
//     case "in_transit":  
//     message = "Your package is on the way!";
//     break;

//     case "delivered":
//     message = "Order delivered. Enjoy!";
//     break;

//     case "cancelled":
//     message = "Order was cancelled and refunded.";
//     break;

//     default:
//     message = "Unknown order status. Contact support.";
//         break;
// }
// console.log(message);


// for loop ------------------------------
// for (let i = 1; i <=20; i++){
//     if (i === 13){
//         continue;
//     } else if (i === 15) {
//         break;
//     } else {
//         console.log(i);
//     }
// }

// exercises 
// for (let i = 1; i<=10; i++){
//     console.log(i);
// }

// for (let i=10; i>=1; i--){
//     console.log(i);
// }
// console.log("Blast Off!");

// for (let i=2; i<=20; i+=2){
//     console.log(i);
// }

// for (let i=1; i<=10; i++){
//     console.log(`5 x ${i} = ${5*i}`);
// }

// for (let i=1; i<=15; i++){
//     if((i % 3) === 0){
//         continue;
//     } else {
//         console.log(i);
//     }
// }


// for (let i=1; i<=50; i++){
//     if ((i > 20) && (i % 7 === 0)){
        
//         console.log(i)
//         break;
//     } 
// }


// for (i=1; i<=10; i++){
//     if(i === 4){
//         continue;
//     } else if (i === 8){
//         console.log("Maintenance Stop");
//         break
//     } else {
//         console.log(i);
//     }
// }


// let userName = "sahan";
// while (userName === "") {
//     console.log(`You didn't enter your name`)
// }
// console.log(`Your name is ${userName}`)


// let count = 10;

// do {
//     console.log("Run una! Count eka:", count);
//     count++;
// } while (count < 5);


// exercises for loop ---------------------------------------
// for (let i=10; i<=100; i+=10){
//     console.log(i);
// };

// for(let i=20; i>=2; i-=2){
//     console.log(i);
// }

// let total = 0;
// for (let i=1; i<=50; i++){
//     total += i;
// }
// console.log(`Total : ${total}`);


// let count = 0;
// for (let i=1; i<=100; i++){
//     if(i%3===0 && i%5===0){
//         count = count + 1;
//     }
// }
// console.log(`Count : ${count}`);


// for (let i=1; i<=20; i++){
//     if(i%3 === 0){
//         continue;
//     } else if (i === 16){
//         console.log(`Limited Reached`);
//         break;
//     } else {
//         console.log(i);
//     }
// }


// let battery = 100;
// while (battery > 20) {
//     battery = battery - 15;
//     console.log(`Using phone... Battery: ${battery}%`)
// }
// console.log("Low Battery! Please charge.");


// let count = 1; 

// while (true) { 
//     if (count > 150 && count % 17 === 0) { 
//         console.log(count); 
//         break; 
//     }
//     count++; 
// }




