document.getElementById("chapter-content").innerHTML = `
<h1>Assignment #14-16</h1>
<h2>Arrays</h2>
`;

// 1. Empty array (literal notation)
var studentNamesLiteral = [];
document.getElementById("chapter-content").innerHTML += `<h4>1. Empty array (literal notation): [${studentNamesLiteral}]</h4>`;

// 2. Empty array (object notation)
var studentNamesObject = new Array();
document.getElementById("chapter-content").innerHTML += `<h4>2. Empty array (object notation): [${studentNamesObject}]</h4>`;

// 3. Strings array
var stringsArray = ["Ali", "Ahmed", "Sara"];
document.getElementById("chapter-content").innerHTML += `<h4>3. Strings Array: [${stringsArray}]</h4>`;

// 4. Numbers array
var numbersArray = [10, 20, 30, 40];
document.getElementById("chapter-content").innerHTML += `<h4>4. Numbers Array: [${numbersArray}]</h4>`;

// 5. Boolean array
var booleanArray = [true, false, true];
document.getElementById("chapter-content").innerHTML += `<h4>5. Boolean Array: [${booleanArray}]</h4>`;

// 6. Mixed array
var mixedArray = ["Ali", 25, true, 3.14];
document.getElementById("chapter-content").innerHTML += `<h4>6. Mixed Array: [${mixedArray}]</h4>`;


var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

let qualHTML = `<h4>7. Qualifications:</h4>`;
for (let i = 0; i < qualifications.length; i++) {
  qualHTML += `${i + 1}) ${qualifications[i]}<br>`;
}
document.getElementById("chapter-content").innerHTML += qualHTML;


var students = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];
var totalMarks = 500;

let resultHTML = `<h4>8. Student Scores & Percentages:</h4>`;
for (let i = 0; i < students.length; i++) {
  let percentage = (scores[i] / totalMarks) * 100;
  resultHTML += `Score of ${students[i]} is ${scores[i]}. Percentage: ${percentage.toFixed(2)}%<br>`;
}
document.getElementById("chapter-content").innerHTML += resultHTML;

let colors = ["Red", "Green", "Blue", "Yellow"];
let output = `<h4>9. Colors Array Manipulation</h4>`;
output += `<p>Initial Colors: ${colors.join(", ")}</p>`;

// a. Add color to the beginning
let colorStart = prompt("Enter a color to add at the beginning:");
if (colorStart) {
  colors.unshift(colorStart);
  output += `<p>After adding "${colorStart}" at the beginning: ${colors.join(", ")}</p>`;
}

// b. Add color to the end
let colorEnd = prompt("Enter a color to add at the end:");
if (colorEnd) {
  colors.push(colorEnd);
  output += `<p>After adding "${colorEnd}" at the end: ${colors.join(", ")}</p>`;
}

// c. Add two more colors to the beginning
colors.unshift("Pink", "Orange");
output += `<p>After adding "Pink" and "Orange" at the beginning: ${colors.join(", ")}</p>`;

// d. Delete first color
colors.shift();
output += `<p>After deleting first color: ${colors.join(", ")}</p>`;

// e. Delete last color
colors.pop();
output += `<p>After deleting last color: ${colors.join(", ")}</p>`;

// f. Add color at a specific index
let indexAdd = +prompt("Enter the index to add a color:");
let colorAtIndex = prompt("Enter the color name to add at index " + indexAdd + ":");
if (!isNaN(indexAdd) && colorAtIndex) {
  colors.splice(indexAdd, 0, colorAtIndex);
  output += `<p>After adding "${colorAtIndex}" at index ${indexAdd}: ${colors.join(", ")}</p>`;
}

// g. Delete colors from a specific index
let indexDelete = +prompt("Enter the index from where you want to delete color(s):");
let countDelete = +prompt("How many colors do you want to delete?");
if (!isNaN(indexDelete) && !isNaN(countDelete)) {
  colors.splice(indexDelete, countDelete);
  output += `<p>After deleting ${countDelete} color(s) from index ${indexDelete}: ${colors.join(", ")}</p>`;
}

document.getElementById("chapter-content").innerHTML += output1;
let studentScores = [320, 230, 480, 120];
let output1 = `<h4>10. Student Scores</h4>`;
output += `<p>Scores of Students: ${studentScores.join(", ")}</p>`;

let sortedScores = [...studentScores].sort((a, b) => a - b);
output1 += `<p>Ordered Scores of Students: ${sortedScores.join(", ")}</p>`;

document.getElementById("chapter-content").innerHTML += output1;

let cities = ["Karachi", "Lahore", "Islamabad", "Peshawar", "Quetta"];
let selectedCities = [cities[2], cities[4]];

let output2 = `<h4>11. Cities List</h4>`;
output2 += `<p>Cities List: ${cities.join(", ")}</p>`;
output2 += `<p>Selected Cities List: ${selectedCities.join(", ")}</p>`;

document.getElementById("chapter-content").innerHTML += output2;

let arr = ["This", "is", "my", "cat"];
let singleString = arr.join(" ");

let output3 = `<h4>12. Join Array</h4>`;
output += `<p>Array: [${arr.join(", ")}]</p>`;
output += `<p>String: ${singleString}</p>`;

document.getElementById("chapter-content").innerHTML += output;

let devices = [];
devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");
devices.push("Monitor");

let output4 = `<h4>13. FIFO (First In First Out)</h4>`;
output4 += `<p>Devices: ${devices.join(", ")}</p>`;

// Display removing in FIFO order
while (devices.length > 0) {
    output4 += `<p>Out: ${devices.shift()}</p>`;
}

document.getElementById("chapter-content").innerHTML += output4;

let stack = [];
stack.push("Keyboard");
stack.push("Mouse");
stack.push("Printer");
stack.push("Monitor");

let output14 = `<h4>14. LIFO (Last In First Out)</h4>`;
output14 += `<p>Devices: ${stack.join(", ")}</p>`;

// Display removing in LIFO order
while (stack.length > 0) {
    output14 += `<p>Out: ${stack.pop()}</p>`;
}

document.getElementById("chapter-content").innerHTML += output14;

let manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

let output15 = `<h4>15. Phone Manufacturers Dropdown</h4>`;
output15 += `<select>`;
for (let i = 0; i < manufacturers.length; i++) {
    output15 += `<option value="${manufacturers[i]}">${manufacturers[i]}</option>`;
}
output15 += `</select>`;

document.getElementById("chapter-content").innerHTML += output15;
document.getElementById("chapter-content").innerHTML += `

<button onclick="window.location.reload()">⬅ Back to Chapters</button>
`;
