//Arithmetic Operators
let x = 10;
let y = 5;
console.log("x:", x);
console.log("y:", y);
console.log("Addition:", x + y);
console.log("Subtraction:", x - y);
console.log("Multiplication:", x * y);
console.log("Division:", x / y);
console.log("Modulus:", x % y);
console.log("Exponentiation:", x ** y);

console.log("--------------------------------------------------");

//unary Operators
let a = 10;
console.log("a:", a);
console.log(a++);
console.log(a);
console.log(a--);
console.log(a);

console.log("--------------------------------------------------");

//assignment Operators
let b = 10;
console.log("b:", b);
b += 5; // equivalent to b = b + 5
console.log("b after addition assignment:", b);
b -= 3; // equivalent to b = b - 3
console.log("b after subtraction assignment:", b);
b *= 2; // equivalent to b = b * 2
console.log("b after multiplication assignment:", b);
b /= 4; // equivalent to b = b / 4
console.log("b after division assignment:", b);

console.log("--------------------------------------------------");
//comparison Operators
let c = 10;
let d = 5;
console.log("c:", c);
console.log("d:", d);
console.log("c == d:", c == d);
console.log("c === d:", c === d);
console.log("c != d:", c != d);
console.log("c > d:", c > d);
console.log("c < d:", c < d);
console.log("c >= d:", c >= d);
console.log("c <= d:", c <= d);
console.log("--------------------------------------------------");


//logical Operators
let e = true;
let f = false;
console.log("e:", e);
console.log("f:", f);
console.log("e && f:", e && f);//logical AND operator
console.log("e || f:", e || f);//logical OR operator
console.log("!e:", !e);//logical NOT operator

console.log("--------------------------------------------------");


//if else statement
let marks = 75;
if (marks >= 90) {
    console.log("Grade: A");
}else if (marks >= 80) {
    console.log("Grade: B");
} else {
    console.log("Grade: C");
}
console.log("--------------------------------------------------");
//if statement
let age = 18;
if (age >= 18) {
    console.log("You are eligible to vote.");
}
console.log("--------------------------------------------------");
//else if statement
let score = 85;
if (score >= 90) {
    console.log("Grade: A");
}else{
    console.log("Grade: B");
}
console.log("--------------------------------------------------");
