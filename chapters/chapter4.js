document.getElementById("chapter-content").innerHTML = `
  <h1>Assignment #4</h1>
  <h2> Variable Names: Legal & Illegal</h2>
`;
var firstName = "John", lastName = "Doe", age = 25;
alert("Three variables declared: " + firstName + ", " + lastName + ", " + age);
var legal1 = "myVar";
var legal2 = "_count";
var legal3 = "$price";
var legal4 = "userName";
var legal5 = "total123";
var illegalNames = [
  "123abc",
  "my-variable",
  "alert",
  "user name",
  "var"
];
document.getElementById("chapter-content").innerHTML += `
  <p><b>Legal variable names:</b> myVar, _count, $price, userName, total123</p>
  <p><b>Illegal variable names:</b> 123abc, my-variable, alert, user name, var</p>
`;
document.getElementById("chapter-content").innerHTML += `
  <h3>Rules for naming JS variables</h3>
  <p>Variable names can only contain <b>letters</b>, <b>numbers</b>, <b>$</b>, and <b>_</b>.<br>
  For example: <code>$my_1stVariable</code></p>

  <p>Variables must begin with a <b>letter</b>, <b>$</b>, or <b>_</b>.<br>
  For example: <code>$name, _name, name</code></p>

  <p>Variable names are case <b>sensitive</b>.</p>

  <p>Variable names should not be JS <b>keywords</b>.</p>
  <button onclick="window.location.reload()">⬅ Back to Chapters</button>
`;
