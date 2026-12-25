// //the 3musketeers of web dev : html(structure), CSS(styles), JavaScript(interactivity,logic)
// console.log("Hello, MADHU!");
// alert("Hello, MADHU! Welcome to the world of JavaScript!");
// window.confirm("Hello, MADHU! Let's learn JavaScript together!");

// //windows object : the window object is the global object in JavaScript that represents the browser window. It provides properties and methods to interact with the browser, such as opening new windows, displaying alerts, and accessing the document object.


// //dom : the document object model is a programming interface for HTML and XML documents. It represents the page so that programs can change the document structure, style, and content. The DOM represents the document as nodes and objects; that way, programming languages can connect to the page.

// console.dir(document.body); //document object is a property of the window object that represents the HTML document loaded in the browser. It provides methods and properties to access and manipulate the content of the page.
// console.log(document.body.children); //children property returns a live HTMLCollection of the child elements of the specified element. It allows you to access and manipulate the child elements of an element in the DOM.


// //dom manipulation : DOM manipulation is the process of using JavaScript to change the structure, style, and content of a web page. It allows developers to create dynamic and interactive web applications by modifying the DOM in response to user actions or other events.
//  let domElement = document.getElementById("dom");
//  console.dir(domElement); //getElementById() method returns a reference to the element by its ID. It allows you to access and manipulate a specific element in the DOM using its unique identifier.

//  //selecting with tags
//  let domLearningElement = document.getElementsByTagName("h2")[0];
//  console.dir(domLearningElement); //getElementsByTagName() method returns a live HTMLCollection of elements with the specified tag name. It allows you to access and manipulate elements in the DOM based on their tag name.

//  //Query selector : querySelector() method returns the first element that matches a specified CSS selector(s) in the document. It allows you to access and manipulate elements in the DOM using CSS selectors.
//  let domLearningElementQuery = document.querySelector("h1#dom");
//  console.dir(domLearningElementQuery);


//  //property : innerHTML property sets or returns the HTML content (inner HTML) of an element. It allows you to change the content of an element in the DOM.
//  domLearningElementQuery.innerHTML = "DOM Manipulation is fun!"; //changing the content of the h1 element with id "dom"

// let div= document.querySelector("div");
// console.dir(div); //querySelector() method returns the first element that matches a specified CSS selector(s) in the document. It allows you to access and manipulate elements in the DOM using CSS selectors.


// //innerHTML property sets or returns the HTML content (inner HTML) of an element. It allows you to change the content of an element in the DOM.
// div.innerHTML = "<h1>DOM Manipulation is fun!</h1>"; //changing the content of the div element
// console.log(div.innerHTML); //getting the content of the div element

// //textContent property sets or returns the text content of an element and all its descendants. It allows you to change the text content of an element in the DOM.
// div.textContent = "<h1>DOM Manipulation is fun!</h1>";
// console.log(div.textContent); //getting the text content of the div element

// let h2 = document.querySelector("h2");
// console.dir(h2.innerText); //querySelector() method returns the first element that matches a specified CSS selector(s) in the document. It allows you to access and manipulate elements in the DOM using CSS selectors.

// h2.innerText = h2.innerText + "<h1>DOM Manipulation is fun!</h1>";

// let div = document.querySelector("div");
// div.style.backgroundColor = "blue"; //style property sets or returns the inline style of an element. It allows you to change the style of an element in the DOM.
// div.style.color = "white";
// div.style.border = "2px solid black";
// div.style.fontSize = "20px";
// console.dir(div); //querySelector() method returns the first element that matches a specified CSS selector(s) in the document. It allows you to access and manipulate elements in the DOM using CSS selectors.

// let id = div.getAttribute("id"); //getAttribute() method returns the value of a specified attribute on the element. It allows you to access the attributes of an element in the DOM.
// console.log(id); //getting the value of the id attribute of the div element

// let para = document.querySelector(".para");
// console.dir(para.getAttribute("class","newclass")); //querySelector() method returns the first element that matches a specified CSS selector(s) in the document. It allows you to access and manipulate elements in the DOM using CSS selectors.

// let newBtn = document.createElement("button"); //createElement() method creates a new HTML element specified by tagName. It allows you to create new elements in the DOM.
// newBtn.innerText = "Click Me!";
// console.log(newBtn); //getting the newly created button element

// let div = document.querySelector("div");
// div.after(newBtn); //after() method adds a new child node to an element after the specified reference node. It allows you to add new elements to the DOM.

// let newHeading = document.createElement("h1");
// newHeading.innerHTML = "DOM Manipulation is fun!";
// document.querySelector("body").prepend(newHeading); //prepend() method adds a new child node to an element before the specified reference node. It allows you to add new elements to the DOM.

// let para = document.querySelector(".para");
// para.remove(); //remove() method removes the specified element from the DOM. It allows you to delete elements from the DOM.


let newBtn = document.createElement("button");
newBtn.innerText = "Click Me!";

newBtn.style.backgroundColor = "blue";
newBtn.style.color = "white";
newBtn.style.border = "2px solid black";
newBtn.style.fontSize = "20px";

document.querySelector("body").prepend(newBtn); //prepend() method adds a new child node to an element before the specified reference node. It allows you to add new elements to the DOM.

//qs2
let para = document.querySelector("p");