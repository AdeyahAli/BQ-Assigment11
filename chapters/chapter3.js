document.getElementById("chapter-content").innerHTML = `
  <h1>Assignment #3</h1>
  <h2> Variables for Numbers</h2>
`;
var age = 20; 
alert("I am " + age + " years old");
if (localStorage.getItem("visits")) {
  var visits = parseInt(localStorage.getItem("visits")) + 1;
} else {
  var visits = 1;
}
localStorage.setItem("visits", visits);

alert("You have visited this site " + visits + " times");
document.getElementById("chapter-content").innerHTML += `
  <p>You have visited this site <b>${visits}</b> times.</p>
`;
var birthYear = 2005;
document.getElementById("chapter-content").innerHTML += `
  <p>My birth year is ${birthYear}</p>
  <p>Data type of my declared variable is number</p>
`;
var visitorName = "John Doe";
var productTitle = "T-shirt(s)";
var quantity = 5;

document.getElementById("chapter-content").innerHTML += `
  <p>${visitorName} ordered ${quantity} ${productTitle} on XYZ Clothing store.</p>
   <button onclick="window.location.reload()">⬅ Back to Chapters</button>
`;
