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
s =x+y;
return s;
}
let val =sum(3,4);
console.log(val)