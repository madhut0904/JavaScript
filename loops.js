//loops print 0 to 5
for (let count = 0; count <= 5; count++) {
    console.log("madhu");//6 executions
}

//calculate sum of first 5 numbers
let sum = 0;
for (let i = 1; i <= 5; i++) {
    sum += i;
}
console.log("Sum of first 5 numbers:", sum);


//while loop print 0 to 5
let count = 0;
while (count <= 5) {
    console.log("madhu");   
    count++;
}

//do while loop print 0 to 5
let i = 0; 
do {
    console.log("madhu");
    i++;
} while (i <= 5);  

//for of loop
let numbers = [0, 1, 2, 3, 4, 5];
for (let i of numbers) {
    console.log("i=", i);
}

//for in loop
let student = {
    name: "MADHU",
    age: 25,
    city: "New York",
    gpa: 8.5,
    isPassed: true
};
for (let key in student) {
    console.log(key + ":", student[key]);
}