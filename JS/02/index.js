// variables 
// const myName = "sahan";
// console.log(myName);

// const city = "Nittambuwa";
// const country = "Sri Lanka";
// console.log(city);
// console.log(country);

// let age = 20;
// age = 21;
// console.log(age);

// let currentLevel = 1;
// console.log(currentLevel);
// currentLevel = 2;
// console.log(currentLevel);

// const isStudent = true;
// let isOnline = false;
// isOnline = true;
// console.log(isOnline);

// const favColor = "pink";
// const favFood = "rice";
// const favMovie = "avengers";
// console.log(favColor);
// console.log(favFood);
// console.log(favMovie);

// let cartItems = 0;
// cartItems = 3;
// console.log(cartItems);

// const firstUser = "Kamal";
// let activeUser = firstUser;
// console.log(activeUser);

// let statusMessage = "Loading...";
// statusMessage = "completed";
// console.log(statusMessage);

// const birthYear = 2002;
// // birthYear = 2005;
// console.log(birthYear);



// data types ----------------------------------------------
// let name = "sahan";   // strings
// let name01 = 'sahan';

// //numbers ---------
// // integer
// let num1 = 3;
// let num2 = -3;

// // decimal 
// let num3 = 1.23;
// let num4 = 5.6;

// // boolean ---------
// let isStudent = true;
// console.log(typeof isStudent);

// let isCitizen = false;
// console.log(isCitizen);

// // undefined --------
// let name02 ;
// console.log(name02);

// // null ---------
// let number = null;
// console.log(number);

// // objects ------
// let person = {
//     name: "sahan",
//     age: 25,
//     job: "farmer",
// };
// console.log(person);

// exercises ------------------
// const brandName = 'acer';
// const modelName = "aspire";
// console.log(brandName);
// console.log(modelName);

// const itemCount = 5;
// const itemPrice = 149.99;
// console.log(itemCount);
// console.log(itemPrice);

// const temperature = -5;
// console.log(typeof temperature);

// const hasDriverLicense = true;
// const isRaining = false ;
// console.log(typeof hasDriverLicense);
// console.log(typeof isRaining);

// let futureGoal ;
// console.log(typeof futureGoal);

// let selectedDiscount = null;
// console.log(selectedDiscount);
// selectedDiscount = 500;
// console.log(selectedDiscount);

// const phone = {
//     name : "samsung",
//     storage: 128,
//     is5G: true,
// };
// console.log(phone);
// console.log(phone.name);

// let person = {
//     name: "sahan",
//     age: 25,
//     job: "farmer",
// };
// console.log(person);
// person.job = "Developer";
// console.log(person);

// console.log(typeof "Hello");
// console.log(typeof 99);
// console.log(typeof false);
// console.log(typeof undefined);



// Arithmetic operators ---------------------------------
// let x = 5 + 2;
// console.log(x);
// let y = 7 - 2;
// console.log(y);
// let a = 5 * 5;
// console.log(a);
// let b = 10/2;
// console.log(b);
// let c = 10 % 3;
// console.log(c);
// x ++;
// console.log(x);
// y --;
// console.log(y);
// let d = 6 ** 6;
// console.log(d);

// first () solve after that * / and after that + -

// exercises -----
// const shirtPrice = 2400;
// const capPrice = 850;
// const givePrice = 5000;
// const total = shirtPrice + capPrice;
// const balance = givePrice - total;
// console.log(balance);

// const width = 12 ;
// const height = 8;
// const area = width * height;
// console.log(area);

// const food = 6450;
// const drinks = 1850;
// const serviceCharge = 0.1;
// const total01 = food + drinks;
// const total02 = total01 * serviceCharge;
// const each = (total01 + total02)/4;
// console.log(each);

// const allunit = 145;
// const first100 = 20;
// const otherUnit = 35;
// const totalBill = (100*first100)+((allunit -100)*35);
// console.log(totalBill);

// const perLiter = 14;
// const literPrice = 340;
// const distance = 210*2;
// const petrolCost = (distance/perLiter)*literPrice;
// console.log(petrolCost);

// const apples = 287;
// const boxes = Math.floor(apples / 12);
// const remainApples = apples % 12;
// console.log(`boxes ${boxes}, remainapples ${remainApples}`);

// const depositPrice = 50000;
// const finalPrice = depositPrice * (1.08 ** 3); // 1.08 * 1.08 * 1.08
// console.log(finalPrice); // 62985.6

// real world project 
// // 1
// const userName = "Sahan Rashmika";
// const monthlyIncome = 85000;
// const rent = 25000;
// const food = 18000;
// const transport = 7500;
// const internet = 4500;
// const totalExpenses = rent + food + transport + internet;
// const remainingBalance = monthlyIncome - totalExpenses;
// const expensePrecentage = Math.round((totalExpenses / monthlyIncome)*100);
// const dailyAverage = Math.round(totalExpenses / 30);
// console.log(`totalExpenses : ${totalExpenses}, remainingBalance ${remainingBalance}, expensePrecentage: ${expensePrecentage}%, dailyAverage: ${dailyAverage}` )

// // 2
// const clientName = "Nimal Perera";
// const totalHoursWorked = 47;
// const hourlyRate = 2500;
// const advancePaid = 30000;
// const tax = 0.05;
// const hoursPerDay = 8;
// const grossProjectValue = hourlyRate * totalHoursWorked;
// const taxAmount = grossProjectValue * tax;
// const netProjectEarning = grossProjectValue - taxAmount;
// const clientBalance = netProjectEarning - advancePaid;
// const fullDays = Math.floor(totalHoursWorked / hoursPerDay);
// const extraHours = totalHoursWorked % hoursPerDay;
// console.log(grossProjectValue);
// console.log(taxAmount);
// console.log(netProjectEarning);
// console.log(advancePaid);
// console.log(clientBalance);
// console.log(`${fullDays}, ${extraHours}`);



// recall -------------------------------------

const laptopPrice = 185000;
const mousePrice = 4500;
const keyboardPrice = 12000;
const total = laptopPrice + mousePrice + keyboardPrice;
const discount = (total / 100) * 10;
const deliveryFee = 1200;
const finalTotal = total - discount + deliveryFee;
console.log(finalTotal);

let bonus = "4500";
const basicSalary = 32500;
bonus = Number(bonus);
const totalSalary = basicSalary + bonus;
console.log(totalSalary);

const allPost = 143; 
const perPage = 15;
const totalPage = Math.ceil(allPost / perPage);
const lastPage = allPost % perPage;
console.log(totalPage);
console.log(lastPage);

const user = {
    name: "unlimited",
    email: "sahan@gmail.com",
    plan: "free"
};
user.plan = "pro"
user.isVerified = true;
delete user.email;
console.log(user);

const deposit = 120000;
const interet = 11;
const interestPrice = (deposit /100) * 11;
const year1 = deposit + interestPrice;
const year2 = year1 + interestPrice;
const year3 = year2 + interestPrice;
const year4 = year3 + interestPrice;
console.log(year4);


const unit = 235;
const first100 = 100 * 20;
const totalUnitPrice = first100 + ((180 - 100)*35) + ((unit - 180)*50);
console.log(totalUnitPrice);

const projectFull = 95000;
const advance = (projectFull/100)*30;
const remain = projectFull - advance;
const perwarika = remain / 4;
console.log(perwarika);

const value01 = undefined;
const value02 = null;
const value03 = Number.isNaN("hello" * 10);
console.log(value01);
console.log(value02);
console.log(value03);

const shop = {
   shopName: "tech hub",
   owner : {
    name : "piyal",
    phone : "0705080942"

   } 
}
console.log(`${shop.shopName} is owned by ${shop.owner.name}`)
















