
//ternary operator
let number = 10;
let result = (number % 2 === 0) ? "Even" : "Odd";
console.log("The number is:", result);

let age = 20;
let eligibility = (age >= 18) ? "Eligible to vote" : "Not eligible to vote";
console.log("Voting eligibility:", eligibility);
console.log("--------------------------------------------------");

//prompt function
let userAge=prompt("Enter your age: ");
console.log("User age:", userAge);

let userNumber = prompt("Enter your number: ");
console.log("User number:", userNumber);
if (userNumber % 5 === 0) {
    console.log("The number is multiple of 5.");
} else {
    console.log("The number is not multiple of 5.");
}

console.log("--------------------------------------------------");


let score = prompt("Enter your score: ");
if(score>=80 && score<=100){
    console.log("Grade: A");
} else if(score>=70 && score<80){
    console.log("Grade: B");
} else if(score>=60 && score<70){
    console.log("Grade: C");
}   else if(score>=50 && score<60){
    console.log("Grade: D");
} else if(score>=0 && score<50){
    console.log("Grade: F");
}

console.log("According to the score, the grade is:", score);