// Smart Budget Tracker ---------------------------------
// const user = {
//     name : "Sahan",
//     currency : "Rs.",
//     monthlyIncome : 120000,
//     savingGoals : 25000,
//     hasEmergencyFund : true,
//     userNote : ""
// };
// const rent = 35000;
// const food = 28000;
// const internet = 12000;
// const gaming = 18000;
// const latestCategory = "entertainment";
// const latestAmount = 4500;
// let categoryLabel ;
// let financialAlert ;
// const totalExpenses = rent + food + internet + gaming + latestAmount;
// const remainBalance = user.monthlyIncome - totalExpenses;
// const expensePrecentage = Math.round((totalExpenses / user.monthlyIncome)*100);
// switch (latestCategory) {
//     case "rent":
//     case "utilities":
//         categoryLabel = "Fixed Essential Bill";
//         break;
//     case "food":
//         categoryLabel = "Daily Living Essential";
//         break;
//     case "entertainment":
//         categoryLabel = "Discretionary";
//         break;
//     default:
//         categoryLabel = "Other";
//         break;
// };

// if (remainBalance < 0){
//     financialAlert = "CRITICAL ALERT: You are in debt! Expenses exceeded income.";
// } else if ((remainBalance < user.savingGoals) && !user.hasEmergencyFund){
//     financialAlert = "HIGH WARNING: Cannot meet savings goal and no emergency fund!";
// } else if (remainBalance < user.savingGoals && user.hasEmergencyFund){
//     financialAlert = "CAUTION: Below savings goal, but emergency fund is intact.";
// } else if (remainBalance >= user.savingGoals && expensePrecentage <= 70){
//     financialAlert = "EXCELLENT: Savings goal met and spending is under control!";
// } else {
//     financialAlert = "GOOD: Savings goal met, but watch your high spending ratio.";
// }

// const savingGoalBadge = remainBalance >= user.savingGoals ? "GOAL ACHIEVED" : "GOAL MISSED";
// const userNoteDisplay = user.userNote ? user.userNote : "No personal notes added for this month.";

// console.log(`Name : ${user.name}`);
// console.log(`Total Income : ${user.currency}${user.monthlyIncome}`);
// console.log(`Total Expenses : ${totalExpenses}`);
// console.log(`Expenses Precentage : ${expensePrecentage}`);
// console.log(`Remaining Balance : ${remainBalance}`);
// console.log(`Latest Category : ${latestCategory} ,${categoryLabel} ,Amount ${user.currency}${latestAmount}`);
// console.log(`Savings Goal Status Badge : ${savingGoalBadge}`);
// console.log(`Smart Financial Alert : ${financialAlert}`);
// console.log(`Personal Note : ${userNoteDisplay}`);




// Mini-Project: Creator Revenue & Ad-Spend Analyzer ------------
// const creator = {
//     channelName : "Pixel Studio",
//     currency : "$",
//     adSenseRevenue : 1450, 
//     sponsorshipRevenue : 600, 
//     affiliateRevenue : 250, 
//     targetNetProfit : 1800, 
//     isMonetized : true, 
//     sponsorNote : ""
// }
// const videoEditingCost = 220;
// const adBoostSpend = 180;
// const softwareSubscriptions = 50;
// const latestExpenseType = "gear";
// const latestExpenseAmount = 150;
// let grossRevenue = creator.adSenseRevenue + creator.sponsorshipRevenue + creator.affiliateRevenue;
// const totalExpenses = videoEditingCost + adBoostSpend + softwareSubscriptions + latestExpenseAmount;
// const netProfit = grossRevenue - totalExpenses;
// const profitMargin = Math.round((netProfit / grossRevenue) * 100);
// console.log(profitMargin);
// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }
