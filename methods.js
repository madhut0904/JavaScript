
//for each method loop in arrays
let arr = ["pune", "mumbai", "nagpur", "nashik"];
arr.forEach(function(element) {
    console.log(element.toUpperCase());
});



//practice
let nums = [25,62,43,12,34,56];
nums.forEach((num) => {
    console.log(num * num);
});

//map method
let numbers = [1, 2, 3, 4, 5];
let squaredNumbers = numbers.map((num) => {
    return num*num;
});
console.log(squaredNumbers); // [1, 4, 9, 16, 25]
let calcsquare = (val) => {
    console.log(val*val);
};

//filter method
let ages = [12, 17, 20, 25, 30];
let adults = ages.filter((age) => {
    return age >= 18;
});
console.log(adults); // [20, 25, 30]