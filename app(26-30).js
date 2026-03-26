// Question 1
var positiveNum = prompt("Enter a positive floating point number:");
positiveNum = Number(positiveNum);
if (positiveNum > 0) {
    var rounded = Math.round(positiveNum);
    var floorVal = Math.floor(positiveNum);
    var ceilVal = Math.ceil(positiveNum);
    
    document.write("<h3>Question 1</h3>");
    document.write("Number: " + positiveNum + "<br>");
    document.write("Round off value: " + rounded + "<br>");
    document.write("Floor value: " + floorVal + "<br>");
    document.write("Ceil value: " + ceilVal + "<br><hr>");
}

// Question 2
var negativeNum = prompt("Enter a NEGATIVE floating point number:");
negativeNum = Number(negativeNum);
if (negativeNum < 0) {
    var roundedNeg = Math.round(negativeNum);
    var floorValNeg = Math.floor(negativeNum);
    var ceilValNeg = Math.ceil(negativeNum);
    
    document.write("<h3>Question 2</h3>");
    document.write("Number: " + negativeNum + "<br>");
    document.write("Round off value: " + roundedNeg + "<br>");
    document.write("Floor value: " + floorValNeg + "<br>");
    document.write("Ceil value: " + ceilValNeg + "<br><hr>");
}

// Question 3
var anyNumber = prompt("Enter any number (positive or negative):");
anyNumber = Number(anyNumber);
var absoluteVal = Math.abs(anyNumber);

document.write("<h3>Question 3</h3>");
document.write("Original number: " + anyNumber + "<br>");
document.write("Absolute value: " + absoluteVal + "<br><hr>");

// Question 4
var diceValue = Math.floor(Math.random() * 6) + 1;
document.write("<h3>Question 4</h3>");
document.write("Dice value: " + diceValue + "<br><hr>");

// Question 5
var coinToss = Math.random() < 0.5 ? "Heads" : "Tails";
document.write("<h3>Question 5</h3>");
document.write("Coin toss result: " + coinToss + "<br><hr>");

// Question 6
var randomNum = Math.floor(Math.random() * 100) + 1;
document.write("<h3>Question 6</h3>");
document.write("Random number between 1 and 100: " + randomNum + "<br><hr>");

// Question 7
var weightInput = prompt("Enter your weight (e.g., 50, 50kgs, 50.2kgs, 50.2kilograms):");
var weight = Number(weightInput);
document.write("<h3>Question 7</h3>");
document.write("The weight of user is " + weight + " kilograms<br><hr>");

// Question 8
var secretNumber = Math.floor(Math.random() * 10) + 1;
var userGuess = prompt("Guess a number between 1 and 10:");
userGuess = Number(userGuess);

document.write("<h3>Question 8</h3>");
if (userGuess === secretNumber) {
    document.write("Congratulations! You guessed the secret number " + secretNumber + "!<br>");
} else {
    document.write("Sorry! The secret number was " + secretNumber + ". Better luck next time!<br>");
}
document.write("<hr>");