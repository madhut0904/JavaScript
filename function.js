//function
//function:block of code that performs a specific task
console.log("hello!");
"abc".toUpperCase(); // "ABC"
[1, 2, 3].push(4); // [1, 2, 3, 4]


function functionName() {
    console.log("This is a function");
    console.log("functions are reusable blocks of code");
}
functionName(); // calling the function
console.log("--------------------------------------------------");

function myFunction(msg) {
    console.log(msg);
}
myFunction("This is a message");

console.log("--------------------------------------------------");

//function-> 2numbers,sum
function sum(x,y) {
    let s = x+y;
return s;
}
let val =sum(3,4);
console.log(val)
console.log("--------------------------------------------------");  

function sum1(x,y) {
    let s = x+y;
    console.log(s);
return s;
let val1 =sum1(5,6);
console.log(val1);
console.log(x)
}



//arrow function
function add(x,y) {
    return x+y;
}
const add1 = (x,y) => {
    console.log(x+y);
}
const mul = (x,y) => {
    console.log(x*y);
}

const arrowSum = (x,y) => x+y;
const printhello = () =>{
     console.log("hello");
}


//practice
function countVowels(str) {
    let count = 0;
    for (const char of str){
        if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'){
            count++;
        }
    }
    return count;
}



