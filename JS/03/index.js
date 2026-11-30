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






// logical operators -------------------------------- 


