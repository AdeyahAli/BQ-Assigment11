document.getElementById("chapter-content").innerHTML = `
<h1>Assignment#17-20</h1>
<h2> Arrays and Loops</h2>
`;

// Q1
document.getElementById("chapter-content").innerHTML += `<h2>Q1: Empty Multidimensional Array</h2>`;
let arr1 = [[], [], []];
document.getElementById("chapter-content").innerHTML += `<p>${JSON.stringify(arr1)}</p>`;

// Q2
document.getElementById("chapter-content").innerHTML += `<h2>Q2: Matrix</h2>`;
let matrix = [
    [0,1,2,3],
    [1,0,1,2],
    [2,1,0,1]
];
let matrixOutput = "<pre>";
for (let i = 0; i < matrix.length; i++) {
    matrixOutput += matrix[i].join(" ") + "\n";
}
matrixOutput += "</pre>";
document.getElementById("chapter-content").innerHTML += matrixOutput;

// Q3
document.getElementById("chapter-content").innerHTML += `<h2>Q3: Counting from 1 to 10</h2>`;
let counting = "";
for (let i = 1; i <= 10; i++) {
    counting += i + " ";
}
document.getElementById("chapter-content").innerHTML += `<p>${counting}</p>`;

// Q4
document.getElementById("chapter-content").innerHTML += `<h2>Q4: Multiplication Table</h2>`;
let tableNum = +prompt("Enter table number:");
let tableLength = +prompt("Enter table length:");
let tableOutput = "";
for (let i = 1; i <= tableLength; i++) {
    tableOutput += `${tableNum} x ${i} = ${tableNum * i}<br>`;
}
document.getElementById("chapter-content").innerHTML += tableOutput;

// Q5
document.getElementById("chapter-content").innerHTML += `<h2>Q5: Fruits Array</h2>`;
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (let i = 0; i < fruits.length; i++) {
    document.getElementById("chapter-content").innerHTML += `<p>${fruits[i]}</p>`;
}

// Q6
document.getElementById("chapter-content").innerHTML += `<h2>Q6: Series</h2>`;
let countingSeries = [], reverseCounting = [], even = [], odd = [], series = [];
for (let i = 1; i <= 20; i++) {
    countingSeries.push(i);
    if (i <= 10) reverseCounting.unshift(i);
    if (i % 2 === 0) even.push(i);
    if (i % 2 !== 0) odd.push(i);
    if (i % 2 === 0) series.push(i + "k");
}
document.getElementById("chapter-content").innerHTML += `
<p><b>Counting:</b> ${countingSeries.join(", ")}</p>
<p><b>Reverse Counting:</b> ${reverseCounting.join(", ")}</p>
<p><b>Even:</b> ${even.join(", ")}</p>
<p><b>Odd:</b> ${odd.join(", ")}</p>
<p><b>Series:</b> ${series.join(", ")}</p>
`;

// Q7
document.getElementById("chapter-content").innerHTML += `<h2>Q7: Search in Bakery</h2>`;
let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let searchItem = prompt("Welcome to ABC Bakery. What do you want to order?");
if (A.includes(searchItem.toLowerCase())) {
    document.getElementById("chapter-content").innerHTML += `<p>${searchItem} is available at index ${A.indexOf(searchItem.toLowerCase())} in our bakery.</p>`;
} else {
    document.getElementById("chapter-content").innerHTML += `<p>We are sorry. ${searchItem} is not available in our bakery.</p>`;
}

// Q8
document.getElementById("chapter-content").innerHTML += `<h2>Q8: Largest Number</h2>`;
let nums = [24, 53, 78, 91, 12];
let largest = Math.max(...nums);
document.getElementById("chapter-content").innerHTML += `<p>Array items: ${nums.join(", ")}</p><p>The largest number is ${largest}</p>`;

// Q9
document.getElementById("chapter-content").innerHTML += `<h2>Q9: Smallest Number</h2>`;
let smallest = Math.min(...nums);
document.getElementById("chapter-content").innerHTML += `<p>Array items: ${nums.join(", ")}</p><p>The smallest number is ${smallest}</p>`;

// Q10
document.getElementById("chapter-content").innerHTML += `<h2>Q10: Multiples of 5 (1–100)</h2>`;
let multiples = [];
for (let i = 5; i <= 100; i += 5) {
    multiples.push(i);
}
document.getElementById("chapter-content").innerHTML += `<p>${multiples.join(", ")}</p>`;

// Back Button
document.getElementById("chapter-content").innerHTML += `
<br><button onclick="window.location.reload()">⬅ Back to Chapters</button>
`;
