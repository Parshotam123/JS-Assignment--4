// Arrays

// Q # 1
var studentNames = [];
console.log(studentNames);

// Q # 2
var studentNames = new Array();
console.log(studentNames);

// Q # 3
var str = ["Ahmed", "Ali", "Asghar", "Pawan"];
console.log(str);

// Q # 4
var num = [1, 2, 3, 4, 5];
console.log(num);

// Q # 5
var bln = [true, false];
console.log(bln);

// Q # 6
var mixArr = ["Anwar", 10, true];
console.log(mixArr);

// Q # 7
var edu = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD"];
document.write("Qualifications:" + "<br> <br>");
for (i = 0; i < edu.length; i++) {
    document.write(edu[i] + "<br>");
}

// Q # 8
var students = ["Pawan", "Aman", "Madhan"];
var scores = [320, 230, 480];
document.write("<br> <br>" + "Score of " + students[0] + " is " + scores[0] + " &" + " Percentage is 64%" + "<br>");
document.write("Score of " + students[1] + " is " + scores[1] + " &" + " Percentage is 46%" + "<br>");
document.write("Score of " + students[2] + " is " + scores[2] + " &" + " Percentage is 96%" + "<br> <br>");

// Q # 9
var colorNames = ["Red", "Blue", "Green"];
for (i = 0; i < colorNames.length; i++) {
    document.write(colorNames[i] + "<br>");
}
// a
colorNames.unshift(prompt("Enter color at starting:"));
document.write("a. "+colorNames + "<br>");

// b
colorNames.push(prompt("Enter color at last:"));
document.write("b. " + colorNames + "<br>");

// c
colorNames.unshift("Violet", "Grey");
document.write("c. " + colorNames + "<br>");

// d
colorNames.shift();
document.write("d. " +colorNames + "<br>");

// e
colorNames.pop();
document.write("e. " +colorNames + "<br>");

// f
colorNames.slice(prompt());
document.write("f. " + colorNames + "<br>");

// g
colorNames.splice(prompt());
document.write("g. " + colorNames + "<br> <br>");

// Q # 10
var ascScore = [320, 125, 500, 460, 250];
document.write("Score of Students" + ascScore + "<br>");
ascScore.sort();
document.write("Ordered Score of Students" + ascScore + "<br> <br>");

// Q # 11
var cities = ["New York", "London", "Tokyo", "Paris", "Sydney", "Rome"];
var selectedCities = cities.slice(2, 3);

document.write("Original cities:", cities + "<br>");
document.write("Selected cities:", selectedCities + "<br> <br>");

// Q # 12
var arr = ["This ", " is ", " my ", " cat"];

document.write(arr + "<br>");
var newString = arr.join('');
document.write(newString + "<br> <br>");

// Q # 13
// Create a new empty array to act as a queue
var myQueue = ["Keyboard", "Monitor", "Mouse", "Printer"];
document.write("Devices" + "<br>" + myQueue + "<br>");

document.write("<br>" + "Out: " + "<br>" + myQueue[0]);
document.write("<br>" + "Out: " + "<br>" + myQueue[1]);
document.write("<br>" + "Out: " + "<br>" + myQueue[2]);
document.write("<br>" + "Out: " + "<br>" + myQueue[3] + "<br> <br>");

// Q # 14
var myQueue = ["Keyboard", "Monitor", "Mouse", "Printer"];
document.write("Devices" + "<br>" + myQueue + "<br>");

document.write("<br>" + "Out: " + "<br>" + myQueue[3]);
document.write("<br>" + "Out: " + "<br>" + myQueue[2]);
document.write("<br>" + "Out: " + "<br>" + myQueue[1]);
document.write("<br>" + "Out: " + "<br>" + myQueue[0] + "<br> <br>");

// Q # 15
var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");

for (let i = 0; i < manufacturers.length; i++) {
  document.write("<option value='" + manufacturers[i] + "'>" + manufacturers[i] + "</option>");
}
document.write("</select>");