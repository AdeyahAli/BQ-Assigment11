document.getElementById("chapter-content").innerHTML = `
<h1>Assignment #12-13</h1>
<h2>If…Else & Else If Statements</h2>
`;

// 1. Check character type
var char = prompt("Enter a character (number/letter):");
var ascii = char.charCodeAt(0);
if (ascii >= 48 && ascii <= 57) {
  document.getElementById("chapter-content").innerHTML += `<h4>1. '${char}' is a Number</h4>`;
} else if (ascii >= 65 && ascii <= 90) {
  document.getElementById("chapter-content").innerHTML += `<h4>1. '${char}' is an Uppercase Letter</h4>`;
} else if (ascii >= 97 && ascii <= 122) {
  document.getElementById("chapter-content").innerHTML += `<h4>1. '${char}' is a Lowercase Letter</h4>`;
} else {
  document.getElementById("chapter-content").innerHTML += `<h4>1. '${char}' is neither a number nor a letter</h4>`;
}

// 2. Larger integer
var int1 = parseInt(prompt("Enter first integer:"));
var int2 = parseInt(prompt("Enter second integer:"));
if (int1 > int2) {
  document.getElementById("chapter-content").innerHTML += `<h4>2. ${int1} is larger</h4>`;
} else if (int2 > int1) {
  document.getElementById("chapter-content").innerHTML += `<h4>2. ${int2} is larger</h4>`;
} else {
  document.getElementById("chapter-content").innerHTML += `<h4>2. Both numbers are equal</h4>`;
}

// 3. Positive / Negative / Zero
var num = parseInt(prompt("Enter a number:"));
if (num > 0) {
  document.getElementById("chapter-content").innerHTML += `<h4>3. ${num} is Positive</h4>`;
} else if (num < 0) {
  document.getElementById("chapter-content").innerHTML += `<h4>3. ${num} is Negative</h4>`;
} else {
  document.getElementById("chapter-content").innerHTML += `<h4>3. The number is Zero</h4>`;
}

// 4. Vowel check
var letter = prompt("Enter a single character to check vowel:");
var vowels = ["a", "e", "i", "o", "u"];
if (vowels.includes(letter.toLowerCase())) {
  document.getElementById("chapter-content").innerHTML += `<h4>4. '${letter}' is a Vowel → true</h4>`;
} else {
  document.getElementById("chapter-content").innerHTML += `<h4>4. '${letter}' is not a Vowel → false</h4>`;
}

// 5. Password check
var correctPassword = "12345";
var userPass = prompt("Enter your password:");
if (!userPass) {
  document.getElementById("chapter-content").innerHTML += `<h4>5. Please enter your password</h4>`;
} else if (userPass === correctPassword) {
  document.getElementById("chapter-content").innerHTML += `<h4>5. Correct! The password you entered matches the original password</h4>`;
} else {
  document.getElementById("chapter-content").innerHTML += `<h4>5. Incorrect password</h4>`;
}

// 6. Fixing if/else
var greeting;
var hour = 13;
if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}
document.getElementById("chapter-content").innerHTML += `<h4>6. Greeting is: ${greeting}</h4>`;

// 7. Time conversion (24hr to message)
var time = parseInt(prompt("Enter time in 24hr format (e.g., 1900 = 7pm):"));
if (time >= 0 && time < 1200) {
  document.getElementById("chapter-content").innerHTML += `<h4>7. Good Morning</h4>`;
} else if (time >= 1200 && time < 1700) {
  document.getElementById("chapter-content").innerHTML += `<h4>7. Good Afternoon</h4>`;
} else if (time >= 1700 && time < 2100) {
  document.getElementById("chapter-content").innerHTML += `<h4>7. Good Evening</h4>`;
} else if (time >= 2100 && time <= 2359) {
  document.getElementById("chapter-content").innerHTML += `<h4>7. Good Night</h4>`;
} else {
  document.getElementById("chapter-content").innerHTML += `<h4>7. Invalid time format</h4>`;
}

document.getElementById("chapter-content").innerHTML += `
<button onclick="window.location.reload()">⬅ Back to Chapters</button>
`;