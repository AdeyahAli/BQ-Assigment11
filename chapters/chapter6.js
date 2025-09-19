document.getElementById("chapter-content").innerHTML=`
<h1>Assignment#6-9</h1>
<h2>Maths Expressions</h2>
`;

// Q1
let num = 10;
document.getElementById("chapter-content").innerHTML += `
<h4>1. Arithmetic Operations</h4>
<p>Initial value: ${num}</p>
<p>Value after increment: ${++num}</p>
<p>Value after addition of 7: ${num += 7}</p>
<p>Value after decrement: ${--num}</p>
<p>Remainder after dividing by 3: ${num % 3}</p>
`;

// Q2
let a = 2, b = 1;
let step1 = --a;
let step2 = step1 - --b;
let step3 = step2 + ++b;
let result = step3 + b--;
document.getElementById("chapter-content").innerHTML += `
<h4>2. Value of a, b & result</h4>
<p>--a = ${step1}</p>
<p>--a - --b = ${step2}</p>
<p>--a - --b + ++b = ${step3}</p>
<p>--a - --b + ++b + b-- = ${result}</p>
<p>Final value of a: ${a}</p>
<p>Final value of b: ${b}</p>
<p>Final result: ${result}</p>
`;

// Q3
let userName = prompt("Enter your name:");
document.getElementById("chapter-content").innerHTML += `
<h4>3. Greeting User</h4>
<p>Hello ${userName ? userName : "Guest"}! Welcome!</p>
`;

// Q5
let tableNum = +prompt("Enter a number for multiplication table:", 5);
let tableHTML = `<h4>5. Multiplication Table of ${tableNum}</h4>`;
for (let i = 1; i <= 10; i++) {
  tableHTML += `${tableNum} x ${i} = ${tableNum * i}<br>`;
}
document.getElementById("chapter-content").innerHTML += tableHTML;

// Q6
let sub1 = prompt("Enter first subject name:");
let sub2 = prompt("Enter second subject name:");
let sub3 = prompt("Enter third subject name:");

let totalMarks = 100;
let marks1 = +prompt(`Enter obtained marks of ${sub1}:`);
let marks2 = +prompt(`Enter obtained marks of ${sub2}:`);
let marks3 = +prompt(`Enter obtained marks of ${sub3}:`);

let obtained = marks1 + marks2 + marks3;
let percentage = (obtained / (totalMarks * 3)) * 100;

document.getElementById("chapter-content").innerHTML += `
<h4>6. Marksheet</h4>
<table border="1" cellpadding="5" style="border-collapse:collapse; text-align:center; margin:auto;">
  <tr>
    <th>Subject</th>
    <th>Total Marks</th>
    <th>Obtained Marks</th>
    <th>Percentage</th>
  </tr>
  <tr>
    <td>${sub1}</td>
    <td>${totalMarks}</td>
    <td>${marks1}</td>
    <td>${(marks1 / totalMarks) * 100}%</td>
  </tr>
  <tr>
    <td>${sub2}</td>
    <td>${totalMarks}</td>
    <td>${marks2}</td>
    <td>${(marks2 / totalMarks) * 100}%</td>
  </tr>
  <tr>
    <td>${sub3}</td>
    <td>${totalMarks}</td>
    <td>${marks3}</td>
    <td>${(marks3 / totalMarks) * 100}%</td>
  </tr>
  <tr>
    <th>Total</th>
    <th>${totalMarks * 3}</th>
    <th>${obtained}</th>
    <th>${percentage.toFixed(2)}%</th>
  </tr>
</table>
`;

document.getElementById("chapter-content").innerHTML += `
<button onclick="window.location.reload()">⬅ Back to Chapters</button>
`;
