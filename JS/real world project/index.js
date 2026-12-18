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




// Online Store Checkout & Delivery Engine -------------------------
const customer = {
    customerName : "",
    vip : false,
    location : "outstation",
    cart : {
        item1 : {
            name : "Gaming Mouse",
            price : 8500,
            qty : 2
        },
        item2 : {
            name : "Mechanical Keyboard",
            price : 15000,
            qty : 1
        }
    },
    promoCode : "SAVE20",
    paymentMethod : "koko"
};
let item1 = customer.cart.item1;
let item2 = customer.cart.item2;
const customerBadge = customer.customerName ? customer.customerName : "Guest Shopper";
const customerStatus = customer.vip ? "VIP Member" : "Standard Member";
const subtotal = (item1.price * item1.qty) + (item2.price * item2.qty);
let discount;
let delivery;
switch (customer.promoCode) {
    case "SAVE10":
        discount = (subtotal / 100) *10;
        break;
    case "SAVE20":
        discount = (subtotal / 100) *20;
        if (discount > 5000){
            discount = 5000
        }
        break;
    case "FLAT1000":
        discount = 1000;
        break;
    default:
        discount = 0
        break;
};
if (subtotal >= 25000){
    delivery = 0;
} else {
    switch (customer.location) {
        case "colombo":
            delivery = 350;
            break;
        case "suburb":
            delivery = 500;
            break;
        case "outstation":
            delivery = 850;
            break;
    
        default:
            break;
    }
}
const finalTotal = subtotal - discount + delivery;
let kokoOneMonth;
let message;
if (customer.paymentMethod === "cod" && finalTotal > 20000){
    message = "Order Blocked: COD not available for orders over Rs. 20,000."
} else if (customer.paymentMethod === "koko"){
    kokoOneMonth = finalTotal / 3;
    message = `Approved: 3 installments of Rs.${Math.round(kokoOneMonth)}`;
} else if (customer.paymentMethod === "card"){
    message = "Approved: Ready to charge card.";
} else {
    message = "Error: Invalid payment method.";
}
console.log(`Customer Name : ${customerBadge}`);
console.log(`Customer Status : ${customerStatus}`);
console.log(`Subtotal : Rs.${subtotal}`);
console.log(`Discount : ${discount}`);
console.log(`Delivery : ${delivery}`);
console.log(`Final Total : Rs.${finalTotal}`);
console.log(`Payement Status : ${customer.paymentMethod}`);
console.log(`Installment Message : ${message}`);




