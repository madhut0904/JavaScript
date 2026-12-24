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

let div = document.querySelector("div");
console.dir(div); //querySelector() method returns the first element that matches a specified CSS selector(s) in the document. It allows you to access and manipulate elements in the DOM using CSS selectors.
color = "red"; //changing the color of the div element to red
div.style.color = color; //style property allows you to access and manipulate the inline styles of an element in the DOM. It allows you to change the appearance of an element by modifying its CSS properties.