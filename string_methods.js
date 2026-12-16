//string methods
let str = "Hello, World!";
console.log(str.length); // 13
console.log(str.toUpperCase()); // HELLO, WORLD!
console.log(str.toLowerCase()); // hello, world!


//trim
let str2 = "   Hello, madhu!   ";
console.log(str2.trim()); // "Hello, madhu!"

//slice
let str3 = "JavaScript is awesome!";
console.log(str3.slice(0, 10)); // "JavaScript"

//concat
let str4 = "Hello, ";
let str5 = "madhu!";
console.log(str4.concat(str5)); // "Hello, madhu!"

//replace
let str6 = "I love JavaScript!";
console.log(str6.replace("JavaScript", "coding")); // "I love coding!"

//charAt
let str7 = "JavaScript";
console.log(str7.charAt(4)); // "S"


let fullName = prompt("Enter your full name without spaces: ");

console.log("@" + fullName + fullName.length );