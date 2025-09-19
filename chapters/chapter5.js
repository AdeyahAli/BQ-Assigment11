document.getElementById("chapter-content").innerHTML =`
<h1>Assignment #5</h1>
<h2>Math Expressions</h2>
`;
var num1 = 5, num2 =3;
var sum = num1 + num2;
document.getElementById("chapter-content").innerHTML +=`
<h4>1. Sum of ${num1} and ${num2} is ${sum}</h4>`;
document.getElementById("chapter-content").innerHTML +=`
<h4>2. Subtraction: ${num1 - num2}</h4>
<h4>Multiplication: ${num1 * num2}</h4>
<h4>Division: ${num1 / num2}</h4>
<h4>Modulus: ${num1 % num2}</h4>
`;

var value;
document.getElementById("chapter-content").innerHTML +=`<h4>3a. Value after varible declaration is: ${value}</h4>`;
value = 5;
document.getElementById("chapter-content").innerHTML += `<h4>3b. Initial value: ${value}</h4>`;
value++;
document.getElementById("chapter-content").innerHTML += `<h4>3c. Value after increment is: ${value}</h4>`;
value += 7;
document.getElementById("chapter-content").innerHTML += `<h4>3d. Value after addition is: ${value}</h4>`;
value--;
document.getElementById("chapter-content").innerHTML += `<h4>3e. Value after decrement is: ${value}</h4>`;
document.getElementById("chapter-content").innerHTML += `<h4>3f. The remainder is: ${value % 3}</h4>`;

var ticketPrice = 600;
var cost = ticketPrice * 5;
document.getElementById("chapter-content").innerHTML += `<h4>4. Cost of 5 tickets is ${cost} PKR</h4>`;

var tableNum = 4;
let tableHTML = `<h4>5. Multuiplication Table of ${tableNum}</h4>`;
for (let i = 1; i <=10; i++) {
    tableHTML += `${tableNum} x ${i} = ${tableNum * i}<br>`;
}
document.getElementById("chapter-content").innerHTML +=tableHTML;

var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
document.getElementById("chapter-content").innerHTML += `<h4>6a. ${celsius}°C is ${fahrenheit}°F</h4>`;
var fTemp = 70;
var cTemp = (fTemp - 32) * 5/9;
document.getElementById("chapter-content").innerHTML += `<h4>6b. ${fTemp}°F is ${cTemp.toFixed(2)}°C</h4>`;

var price1 = 650, price2 = 100;
var qty1 = 3, qty2 = 7;
var shipping = 100;
var totalCost = (price1 * qty1) + (price2 * qty2) + shipping;
document.getElementById("chapter-content").innerHTML += `
  <h4>7. Shopping Cart</h4>
  <p>Price of item 1: ${price1}</p>
  <p>Quantity of item 1: ${qty1}</p>
  <p>Price of item 2: ${price2}</p>
  <p>Quantity of item 2: ${qty2}</p>
  <p>Shipping Charges: ${shipping}</p>
  <h5><b>Total cost: ${totalCost}</b></h5>
`;
var totalMarks = 980, obtained = 804;
var percentage = (obtained / totalMarks) * 100;
document.getElementById("chapter-content").innerHTML += `
<h4>8. Mark Sheet</h4>
<p>Total Marks: ${totalMarks}</p>
<p>Marks Obtained: ${obtained}</p>
<p>Percentage: ${percentage.toFixed(2)}%</p>
`;
var dollars = 10, riyals = 25;
var inPKR = (dollars * 104.80) + (riyals * 28);
document.getElementById("chapter-content").innerHTML += `
<h4>9. Total Currency in PKR: ${inPKR}</h4>`;
var number = 10;
var result = ((number + 5) * 10) / 2;
document.getElementById("chapter-content").innerHTML += `
  <h4>10. Result of arithmetic sequence is ${result}</h4>
`;

var currentYear = 2025, birthYear = 2000;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;
document.getElementById("chapter-content").innerHTML += `
  <h4>11. They are either ${age1} or ${age2} years old.</h4>
`;

var radius = 20;
var circumference = 2 * 3.142 * radius;
var area = 3.142 * radius * radius;
document.getElementById("chapter-content").innerHTML += `
  <h4>12. The circumference is ${circumference}</h4>
  <h4>The area is ${area}</h4>
`;

var snack = "Chocolate Chip";
var currentAge = 15, maxAge = 65, perDay = 3;
var totalSnacks = (maxAge - currentAge) * 365 * perDay;
document.getElementById("chapter-content").innerHTML += `
  <h4>13. You will need ${totalSnacks} ${snack} to last you until the ripe old age of ${maxAge}</h4>
<button onclick="window.location.reload()">⬅ Back to Chapters</button>
  `;