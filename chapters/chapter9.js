document.getElementById("chapter-content").innerHTML = `
<h1>Assignment #9-11</h1>
<h2>User Input & Conditional Statement</h2>
`;

var city = prompt("Enter your city name:");

if (city && city.toLowerCase() === "karachi") {
  document.getElementById("chapter-content").innerHTML += `
    <h4>1. Welcome to city of lights</h4>
  `;
} else {
  document.getElementById("chapter-content").innerHTML += `
    <h4>1. Welcome to ${city || "Unknown City"}</h4>
  `;
}
var gender = prompt("Enter your gender (male/female):");

if (gender && gender.toLowerCase() === "male") {
  document.getElementById("chapter-content").innerHTML += `
    <h4>2. Good Morning Sir</h4>
  `;
} else if (gender && gender.toLowerCase() === "female") {
  document.getElementById("chapter-content").innerHTML += `
    <h4>2. Good Morning Ma’am</h4>
  `;
} else {
  document.getElementById("chapter-content").innerHTML += `
    <h4>2. Good Morning!</h4>
  `;
}
var signal = prompt("Enter traffic signal color (Red, Yellow, Green):");

let message;
if (signal && signal.toLowerCase() === "red") {
  message = "Must Stop";
} else if (signal && signal.toLowerCase() === "yellow") {
  message = "Ready to move";
} else if (signal && signal.toLowerCase() === "green") {
  message = "Move now";
} else {
  message = "Invalid signal color entered.";
}

document.getElementById("chapter-content").innerHTML += `
  <h4>3. Traffic Signal</h4>
  <table border="1" cellspacing="0" cellpadding="8" style="margin:auto; text-align:center;">
    <tr>
      <th>Signal Color</th>
      <th>Message</th>
    </tr>
    <tr>
      <td>${signal}</td>
      <td>${message}</td>
    </tr>
  </table>
`;
var fuel = parseFloat(prompt("Enter remaining fuel in litres:"));

if (fuel < 0.25) {
  document.getElementById("chapter-content").innerHTML += `
    <h4>4. Please refill the fuel in your car</h4>
  `;
} else {
  document.getElementById("chapter-content").innerHTML += `
    <h4>4. You have enough fuel (${fuel} litres)</h4>
  `;
}
let outputs = "";

// (a)
var a = 4;
if (++a === 5){
  outputs += "<p>a) given condition for variable a is true</p>";
}

// (b)
var b = 82;
if (b++ === 83){
  outputs += "<p>b) given condition for variable b is true</p>";
} else {
  outputs += "<p>b) condition not true</p>";
}

// (c)
var c = 12;
if (c++ === 13){
  outputs += "<p>c) condition 1 is true</p>";
}
if (c === 13){
  outputs += "<p>c) condition 2 is true</p>";
}
if (++c < 14){
  outputs += "<p>c) condition 3 is true</p>";
}
if(c === 14){
  outputs += "<p>c) condition 4 is true</p>";
}

// (d)
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
  outputs += "<p>d) The cost equals</p>";
}

// (e)
if (true){
  outputs += "<p>e) True</p>";
}
if (false){
  outputs += "<p>e) False</p>";
}

// (f)
if("car" < "cat"){
  outputs += "<p>f) car is smaller than cat</p>";
}

document.getElementById("chapter-content").innerHTML += outputs;


var sub1 = parseFloat(prompt("Enter marks obtained in Subject 1:"));
var sub2 = parseFloat(prompt("Enter marks obtained in Subject 2:"));
var sub3 = parseFloat(prompt("Enter marks obtained in Subject 3:"));
var totalMarks = parseFloat(prompt("Enter total marks:"));

// Calculate
var obtained = sub1 + sub2 + sub3;
var percentage = (obtained / totalMarks) * 100;

// Decide Grade & Remarks
let grade, remarks;

if (percentage >= 80) {
  grade = "A-one";
  remarks = "Excellent";
} else if (percentage >= 70) {
  grade = "A";
  remarks = "Good";
} else if (percentage >= 60) {
  grade = "B";
  remarks = "You need to improve";
} else {
  grade = "Fail";
  remarks = "Sorry";
}

// Show the grading table
let gradingTable = `
<h4>Grading Criteria</h4>
<table border="1" cellspacing="0" cellpadding="8" style="margin:auto; text-align:center;">
  <tr>
    <th>Percentage %</th>
    <th>Grade</th>
    <th>Remarks</th>
  </tr>
  <tr>
    <td>&ge; 80</td>
    <td>A-one</td>
    <td>Excellent</td>
  </tr>
  <tr>
    <td>&ge; 70</td>
    <td>A</td>
    <td>Good</td>
  </tr>
  <tr>
    <td>&ge; 60</td>
    <td>B</td>
    <td>You need to improve</td>
  </tr>
  <tr>
    <td>&lt; 60</td>
    <td>Fail</td>
    <td>Sorry</td>
  </tr>
</table>
`;

document.getElementById("chapter-content").innerHTML += gradingTable;

// Show the result mark sheet
document.getElementById("chapter-content").innerHTML += `
<h4>Mark Sheet</h4>
<p>Total Marks: ${totalMarks}</p>
<p>Marks Obtained: ${obtained}</p>
<p>Percentage: ${percentage.toFixed(2)}%</p>
<p>Grade: ${grade}</p>
<p>Remarks: ${remarks}</p>`;

var secret = 7; // Secret number (1-10)
var guess = parseInt(prompt("Guess the secret number (1-10):"));
if (guess === secret) {
  document.getElementById("chapter-content").innerHTML += `<h4>7a. Bingo! Correct answer 🎉</h4>`;
} else if (guess + 1 === secret) {
  document.getElementById("chapter-content").innerHTML += `<h4>7b. Close enough to the correct answer 😅</h4>`;
} else {
  document.getElementById("chapter-content").innerHTML += `<h4>7. Wrong guess! The secret was ${secret}</h4>`;
}

// 8. Divisible by 3
var num3 = parseInt(prompt("Enter a number to check divisibility by 3:"));
if (num3 % 3 === 0) {
  document.getElementById("chapter-content").innerHTML += `<h4>8. ${num3} is divisible by 3 ✅</h4>`;
} else {
  document.getElementById("chapter-content").innerHTML += `<h4>8. ${num3} is not divisible by 3 ❌</h4>`;
}

// 9. Even or Odd
var numEO = parseInt(prompt("Enter a number to check even or odd:"));
if (numEO % 2 === 0) {
  document.getElementById("chapter-content").innerHTML += `<h4>9. ${numEO} is Even</h4>`;
} else {
  document.getElementById("chapter-content").innerHTML += `<h4>9. ${numEO} is Odd</h4>`;
}

// 10. Temperature Messages
var temp = parseFloat(prompt("Enter temperature:"));
if (temp > 40) {
  document.getElementById("chapter-content").innerHTML += `<h4>10. It is too hot outside.</h4>`;
} else if (temp > 30) {
  document.getElementById("chapter-content").innerHTML += `<h4>10. The Weather today is Normal.</h4>`;
} else if (temp > 20) {
  document.getElementById("chapter-content").innerHTML += `<h4>10. Today’s Weather is cool.</h4>`;
} else if (temp > 10) {
  document.getElementById("chapter-content").innerHTML += `<h4>10. OMG! Today’s weather is so Cool.</h4>`;
} else {
  document.getElementById("chapter-content").innerHTML += `<h4>10. It's freezing cold! ❄️</h4>`;
}

// 11. Calculator
var num1 = parseFloat(prompt("Enter first number:"));
var num2 = parseFloat(prompt("Enter second number:"));
var operation = prompt("Enter operation (+, -, *, /, %):");
var result;

if (operation === "+") {
  result = num1 + num2;
} else if (operation === "-") {
  result = num1 - num2;
} else if (operation === "*") {
  result = num1 * num2;
} else if (operation === "/") {
  result = num1 / num2;
} else if (operation === "%") {
  result = num1 % num2;
} else {
  result = "Invalid operation";
}

document.getElementById("chapter-content").innerHTML += `
<h4>11. Calculator</h4>
<p>First Number: ${num1}</p>
<p>Second Number: ${num2}</p>
<p>Operation: ${operation}</p>
<p>Result: ${result}</p>`;
document.getElementById("chapter-content").innerHTML += `
  <button onclick="window.location.reload()">⬅ Back to Chapters</button>
`;
