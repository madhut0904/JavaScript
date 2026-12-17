let markss = [90, 80, 70, 60, 50];
console.log(markss);
console.log(markss.length); // 5

let heroes = ["Superman", "Batman", "Spiderman","Ironman"];
console.log(heroes);
console.log(heroes.length); // 4

let names = ["madhu", "sai","lohi", "kumar","harsha"];
console.log(names);
console.log(names.length); // 5

//array indices
let fruits = ["apple", "banana", "orange", "grapes"];
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);
console.log("--------------------------------------------------");

//looping over an array
let colors = ["red", "green", "blue", "yellow"];
for (let i = 0; i < colors.length; i++) {
    console.log(colors[i]);
}
console.log("--------------------------------------------------");

//for of
for(let color of colors){
    console.log(color);
}
console.log("--------------------------------------------------");


//city
let cities = ["New York", "Los Angeles", "Chicago", "Houston"];
for (let city of cities) {
    console.log(city);
}
console.log("--------------------------------------------------");

//practice
let marks = [85, 90, 78, 92, 88];
let sum = 0;
for(let val of marks){
    sum += val;
}
let average = sum / marks.length;
console.log(`Average marks of the students: ${average}`);//86.6
console.log("--------------------------------------------------");

 //practice2
 //all items have an offer of 10% OFF ON THEM .change the array to store final price after appying offer
let prices = [100, 200, 300, 400, 500];
for (let i = 0; i < prices.length; i++) {
    prices[i] = prices[i] - (prices[i] * 0.1); // applying 10% discount
}
console.log(prices);