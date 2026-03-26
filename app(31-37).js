// Question 1
var currentDate = new Date();
document.write(currentDate + "<br><hr>");

// Question 2
var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var currentMonth = months[currentDate.getMonth()];
alert("Current month: " + currentMonth);

// Question 3
var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var currentDay = days[currentDate.getDay()];
alert("Today is " + currentDay);

// Question 4
var today = new Date();
var dayOfWeek = today.getDay();
if (dayOfWeek === 0 || dayOfWeek === 6) {
    alert("It's Fun day");
}

// Question 5
var currentDayOfMonth = today.getDate();
if (currentDayOfMonth < 16) {
    document.write("First fifteen days of the month<br><hr>");
} else {
    document.write("Last days of the month<br><hr>");
}

// Question 6
var currentDateTime = new Date();
var elapsedMilliseconds = currentDateTime.getTime();
var elapsedMinutes = elapsedMilliseconds / (1000 * 60);
document.write("Current Date: " + currentDateTime + "<br>");
document.write("Elapsed milliseconds since January 1, 1970: " + elapsedMilliseconds + "<br>");
document.write("Elapsed minutes since January 1, 1970: " + elapsedMinutes + "<br><hr>");

// Question 7
var currentHour = today.getHours();
if (currentHour < 12) {
    alert("It's AM");
} else {
    alert("It's PM");
}

// Question 8
var laterDate = new Date(2020, 11, 31);
document.write("Later date: " + laterDate + "<br><hr>");

// Question 9
var ramadanStart = new Date(2015, 5, 18);
var currentDateObj = new Date();
var timeDiff = currentDateObj - ramadanStart;
var daysPassed = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
alert("Days passed since 1st Ramadan (June 18, 2015): " + daysPassed + " days");

// Question 10
var startOf2015 = new Date(2015, 0, 1);
var referenceDate = new Date();
var secondsElapsed = (referenceDate - startOf2015) / 1000;
document.write("Seconds elapsed between beginning of 2015 and now: " + secondsElapsed + "<br><hr>");

// Question 11
var currentDateTimeObj = new Date();
document.write("Current date and time: " + currentDateTimeObj + "<br><hr>");

// Question 12
var currentDateObj2 = new Date();
var hours = currentDateObj2.getHours();
currentDateObj2.setHours(hours + 1);
document.write("Date object after resetting an hour ahead: " + currentDateObj2 + "<br><hr>");

// Question 13
var currentDateObj3 = new Date();
currentDateObj3.setFullYear(currentDateObj3.getFullYear() - 100);
alert("Date 100 years back: " + currentDateObj3);

// Question 14
var userAge = prompt("Enter your age:");
var currentYear = new Date().getFullYear();
var birthYear = currentYear - userAge;
document.write("Your birth year is: " + birthYear + "<br><hr>");

// Question 15
var customerName = prompt("Enter customer name:");
var currentMonthName = months[new Date().getMonth()];
var units = prompt("Enter number of units consumed:");
units = Number(units);
var chargesPerUnit = 15.75;
var netAmount = units * chargesPerUnit;
var lateSurcharge = netAmount * 0.05;
var grossAmount = netAmount + lateSurcharge;

document.write("<h3>K-Electric Bill</h3>");
document.write("Customer Name: " + customerName + "<br>");
document.write("Current Month: " + currentMonthName + "<br>");
document.write("Number of units: " + units + "<br>");
document.write("Charges per unit: " + chargesPerUnit.toFixed(2) + "<br>");
document.write("Net Amount Payable (within Due Date): " + netAmount.toFixed(2) + "<br>");
document.write("Late Payment Surcharge: " + lateSurcharge.toFixed(2) + "<br>");
document.write("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(2) + "<br><hr>");