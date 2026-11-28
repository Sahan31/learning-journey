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


