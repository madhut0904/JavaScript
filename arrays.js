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


//ARRAYS METHODS
let vegetables = ["carrot", "broccoli", "spinach", "cauliflower"];
//push method
vegetables.push("cabbage");
console.log(vegetables); 
// ["carrot", "broccoli", "spinach", "cauliflower", "cabbage"]


//pop method
vegetables.pop("carrot");
console.log(vegetables);
console.log("--------------------------------------------------");


//toString method
let fruits1 = ["apple", "banana", "orange"];
console.log(fruits1);
console.log(fruits1.toString()); // "apple,banana,orange"
console.log("--------------------------------------------------");


//concat method
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combinedArr = arr1.concat(arr2);
console.log(combinedArr); // [1, 2, 3, 4, 5, 6]
console.log("--------------------------------------------------");

let marvels = ["Ironman", "Thor", "Hulk"];
let dc = ["Batman", "Superman", "Wonder Woman"];
let combinedHeroes = marvels.concat(dc);
console.log(combinedHeroes); // ["Ironman", "Thor", "Hulk", "Batman", "Superman", "Wonder Woman"]
console.log("--------------------------------------------------");



//unshift method
let animals = ["cat", "dog", "rabbit"];
animals.unshift("elephant");
console.log(animals); // ["elephant", "cat", "dog", "rabbit"]
console.log("--------------------------------------------------");

//shift method
animals.shift();
console.log(animals); // ["cat", "dog", "rabbit"]
console.log("--------------------------------------------------");


//slice method
let numbers = [1, 2, 3, 4, 5];
let slicedNumbers = numbers.slice(1, 4); // extracts elements from index 1 to 3
console.log(slicedNumbers); // [2, 3, 4]
console.log("--------------------------------------------------");


//splice method
let fruits2 = ["apple", "banana", "orange", "grapes"];
fruits2.splice(1, 2, "kiwi", "mango");
console.log(fruits2); // ["apple", "kiwi", "mango", "grapes"]
console.log("--------------------------------------------------");

fruits2.splice(2, 1); // removes "mango"
console.log(fruits2); // ["apple", "kiwi", "grapes"]
console.log("--------------------------------------------------");

fruits2.splice(1, 0, "pear"); // adds "pear" at index 1
console.log(fruits2);
console.log("--------------------------------------------------");



//practice3
let companies = ["Google", "Microsoft", "Apple", "Amazon","Facebook","Twitter","Netflix","Tesla"];
console.log(companies);
//remove the first company
companies.shift();
console.log(companies);
//remove apple and add ibm in its place
companies.splice(2, 1, "IBM");
console.log(companies);
//add "Oracle" at the end of the array
companies.push("Oracle");
console.log(companies);






