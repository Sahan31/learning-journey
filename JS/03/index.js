// truthy and falsy ----------------------------- 
// const userProfile = "";
// let message = "";
// if (!userProfile){
//     message = "No bio added yet.";
// } else {
//     message = "Bio saved successfully!";
// }


// const cartItems = 0;
// let message = "";
// if (cartItems){
//     message = "Proceed to checkout.";
// } else {
//     message = "Your cart is empty. Add items first.";
// }


// ternary operator ---------------
// let age = 14 ;
// const message = age >= 18 ? "Adult" : "Minor" ;
// console.log(message);

// let time = 11;
// const message01 = time < 12 ? "Good Morning" : "Good afternoon" ;
// console.log(message01);

// const isStudent = true ;
// const message02 = isStudent ? "student" : "not student";
// console.log(message02);

// const purchaseAmount = 25000;
// const discount = purchaseAmount >= 20000 ? 10 : 0
// console.log(`Your total ${purchaseAmount - (purchaseAmount /100)*discount}`); 


// const videoLength = 61;
// const videoType = videoLength < 60 ? "Short" : "Reel";
// console.log(videoType);

// const signal = 75;
// const connection = signal > 50 ? "Strong Connection" : "Weak Connection";
// console.log(connection);

// const orderSubtotal = 2800;
// const deliveryFee = orderSubtotal > 3000 ? 0 : 350 ;
// const finalBill = orderSubtotal + deliveryFee ;
// console.log(`Total Payable: Rs. ${finalBill}`) ;

// const isDarkMode = true ;
// const message = isDarkMode ? "Dark Theme Active" : "Light Theme Active" ;
// console.log(message);

// const workingHours = 46; 
// const perHour = 1000;
// const bonus = workingHours > 40 ? 5000 : 0;
// const salary = (perHour * workingHours) + bonus;
// console.log(`Weekly Salary: Rs. ${salary}`);


// switch ---------------------------------------------
// let day = "sun";
// switch (day) {
//     case 1:
//         console.log("It is monday")
//         break;
//     case 2:
//         console.log("It is tuesday")
//         break;
//     case 3:
//         console.log("It is wednesday")
//         break;
//     case 4:
//         console.log("It is thursday")
//         break;
//     case 5:
//         console.log("It is friday")
//         break;
//     case 6:
//         console.log("It is saturday")
//         break;
//     case 7:
//         console.log("It is sunday")
//         break;

//     default:
//         console.log(`${day} is not a day`)
//         break;
// }

// let testScore = 33;
// let grade ;
// switch (true) {
//     case testScore >= 80:
//         grade = "A";
//         break;
//     case testScore >= 60:
//         grade = "B";
//         break;
//     case testScore >= 40:
//         grade = "C";
//         break;

//     default:
//         grade = "F";
//         break;
// }
// console.log(grade);


// let lightColor = "yellow";
// let toDo = "";
// switch (lightColor) {
//     case "red":
//         toDo = "Stop! Do not cross.";
//         break;
//     case "yellow":
//         toDo = "Slow down and prepare to stop.";
//         break;
//     case "green":
//         toDo = "Go! Road is clear.";
//         break;
        
//     default:
//         toDo = "Broken traffic light!"
//         break;
// }
// console.log(toDo);


// let planName = "gold";
// let price ;
// switch (planName) {
//     case "free":
//         price = 0;
//         break;
//     case "basic":
//         price = 1500;
//         break;
//     case "pro":
//         price = 3500;
//         break;
//     case "enterprise":
//         price = 9000;
//         break;

//     default:
//         price = null;
//         break;
// }
// if (price !== null) {
//     console.log(`Selected Plan: ${planName} - Rs. ${price}/month`);
// } else {
//     console.log("Invalid plan selected.");
// }


// let dayName = "sunday";
// let message ;
// switch (dayName) {
//     case "monday":
//     case "tuesday":
//     case "wednesday":
//     case "thursday":
//     case "friday":
//     message = "Workday: Focus on coding!"
//     break;
//     case "saturday":
//     case "sunday":
//     message = "Weekend: Time to rest and recharge!"
//     break;
// default:
//     message = "Invalid day name."
//         break;
// }
// console.log(message);




// Real-World Project -----------------------------------------
// Smart Budget Tracker ---------------------------------
const user = {
    name : "Sahan",
    currency : "Rs.",
    monthlyIncome : 120000,
    savingGoals : 25000,
    hasEmergencyFund : true,
    userNote : ""
};
const rent = 35000;
const food = 28000;
const internet = 12000;
const gaming = 18000;
const latestCategory = "entertainment";
const latestAmount = 4500;
let categoryLabel ;
let financialAlert ;
const totalExpenses = rent + food + internet + gaming + latestAmount;
const remainBalance = user.monthlyIncome - totalExpenses;
const expensePrecentage = Math.round((totalExpenses / user.monthlyIncome)*100);
switch (latestCategory) {
    case "rent":
    case "utilities":
        categoryLabel = "Fixed Essential Bill";
        break;
    case "food":
        categoryLabel = "Daily Living Essential";
        break;
    case "entertainment":
        categoryLabel = "Discretionary";
        break;
    default:
        categoryLabel = "Other";
        break;
};

if (remainBalance < 0){
    financialAlert = "CRITICAL ALERT: You are in debt! Expenses exceeded income.";
} else if ((remainBalance < user.savingGoals) && !user.hasEmergencyFund){
    financialAlert = "HIGH WARNING: Cannot meet savings goal and no emergency fund!";
} else if (remainBalance < user.savingGoals && user.hasEmergencyFund){
    financialAlert = "CAUTION: Below savings goal, but emergency fund is intact.";
} else if (remainBalance >= user.savingGoals && expensePrecentage <= 70){
    financialAlert = "EXCELLENT: Savings goal met and spending is under control!";
} else {
    financialAlert = "GOOD: Savings goal met, but watch your high spending ratio.";
}

const savingGoalBadge = remainBalance >= user.savingGoals ? "GOAL ACHIEVED" : "GOAL MISSED";
const userNoteDisplay = user.userNote ? user.userNote : "No personal notes added for this month.";

console.log(`Name : ${user.name}`);
console.log(`Total Income : ${user.currency}${user.monthlyIncome}`);
console.log(`Total Expenses : ${totalExpenses}`);
console.log(`Expenses Precentage : ${expensePrecentage}`);
console.log(`Remaining Balance : ${remainBalance}`);
console.log(`Latest Category : ${latestCategory} ,${categoryLabel} ,Amount ${user.currency}${latestAmount}`);
console.log(`Savings Goal Status Badge : ${savingGoalBadge}`);
console.log(`Smart Financial Alert : ${financialAlert}`);
console.log(`Personal Note : ${userNoteDisplay}`);





