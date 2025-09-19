document.getElementById("chapter-content").innerHTML =`
<h1>Assignment #2</h1>
<h2>Variables For Strings</h2>
`;
var username;
var myName = "Adeyah Ali";
var message = "Hello World";
alert(message);
var studentName = "John Doe";
var studentAge = "20 years old";
var studentCourse = "Certified Web and Mobile Application Development";
alert(studentName);
alert(studentAge);
alert(studentCourse);
var pizza = "Pizza\nPizz\nPiz\nPi\nP";
alert(pizza);
var email = "example@example.com";
alert("My email address is " +email);
var book = "A Smarter Way to Learn JAVA SCRIPT";
alert("I'M trying to learn from the book " +book);
document.getElementById("chapter-content").innerHTML +=`
  <p>Yah! I can write HTML content through JavaScript</p>
  <button onclick="window.location.reload()">⬅ Back to Chapters</button>
`;
var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(design);
document.getElementById("chapter-content").innerHTML +=`
<p>${design}</p>
`;