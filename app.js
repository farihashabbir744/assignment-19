// math method

// Question 1
 var num = parseFloat(prompt("Enter a positive number:"));
document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
 document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num));


// Question 2
var num = parseFloat(prompt("Enter a negative floating point number:"));
document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num));

// Question 3
var num = parseFloat(prompt("Enter a number:"));
 document.write("Number: " + num + "<br>");
 document.write("Absolute value: " + Math.abs(num));


//  Question 4
 var dice = Math.floor(Math.random() * 6) + 1;
document.write("Random Dice Value: " + dice);

// Question 5
 var toss = Math.floor(Math.random() * 2);
if (toss === 0) {
 document.write("Random Coin Value: Heads");
} else { document.write("Random Coin Value: Tails");
    }
// Question 6
var randomNum = Math.floor(Math.random() * 100) + 1;
document.write("Random Number between 1 and 100: " + randomNum);

// Question 7
var userInput = prompt("Enter your weight:");
var weight = parseFloat(userInput);
document.write("Your weight is: " + weight + " kgs");




// Question 8
var secretNumber = Math.floor(Math.random() * 10) + 1;
 var userGuess = parseInt(prompt("Guess a number between 1 and 10:"));
 if (userGuess === secretNumber) {
    document.write("🎉 Congratulations! You guessed the correct number.");
}
 else {
        document.write(" Sorry! The secret number was " + secretNumber);

 }


//  Date method

// Question 1
    var currentDate = new Date();
    document.write("Current Date and Time: " + currentDate);

// Question 2
    var now = new Date();
    var months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];
    var currentMonth = months[now.getMonth()];
    alert("Current Month: " + currentMonth);

// Question 3
    var now = new Date();
    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    var currentDay = days[now.getDay()];

    
    alert("Today is: " + currentDay);

    // Question 4

    var today = new Date();
    var day = today.getDay();
    if (day === 0 || day === 6) {
        document.write("It's Fun day 🎉");
    } else {
        document.write("It's a weekday.");
    }
// Question 5
    var today = new Date();
    var day = today.getDate();
    if (day < 16) {
        document.write("First fifteen days of the month");
    } else {
        document.write("Last days of the month");
    }



