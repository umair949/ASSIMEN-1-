// Question 1
var product = "Laptop";
var price = 999.99;
var inStock = true;
console.log(product, price, inStock);

// Question 2
var remainder = 27 % 4;
var square = 12 ** 2;
var numA = 8;
numA++;
var numB = 15;
numB -= 2;
console.log(remainder, square, numA, numB);

// Question 3
var firstName = "alex";
var lastName = "SMITH";
var fullName = firstName + " " + lastName;
var properName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase() + " " +
                 lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();
var nameLength = properName.length;
console.log(properName, nameLength);

// Question 4
var temp = 25;
if(temp > 30) {
    console.log("Hot day");
} else if(temp >= 20 && temp <= 30) {
    console.log("Pleasant day");
} else {
    console.log("Cold day");
}

// Question 5
var eqCheck = 15 === "15";
var rangeCheck = 20 > 15 && 20 < 25;
var orCheck = 10 != 10 || 5 > 3;
console.log(eqCheck, rangeCheck, orCheck);

// Question 6
var colors = ["red", "green", "blue"];
colors.push("yellow");
colors.shift();
colors.splice(1, 0, "purple");
console.log(colors);
console.log(colors.length);

// Question 7
var fruits = ["apple", "banana", "cherry", "date", "elderberry"];
fruits.splice(2, 1);
fruits.splice(2, 1, "dragonfruit");
var middle = fruits.slice(1, 4);
console.log(fruits);
console.log(middle);

// Question 8
var sum = 0;
for(var i = 1; i <= 10; i++) {
    if(i === 5) continue;
    if(i === 9) break;
    console.log(i);
    sum += i;
}
console.log("Sum:", sum);

// Question 9
for(var i = 1; i <= 5; i++) {
    var line = "";
    for(var j = 1; j <= i; j++) {
        line += "*";
    }
    console.log(line);
}

// Question 10
var text = "The quick brown fox jumps over the lazy dog";
var posFox = text.indexOf("fox");
var extract = text.substring(10, 19);
var hasDog = text.includes("dog");
var char10 = text.charAt(10);
console.log(posFox, extract, hasDog, char10);

// Question 11
var sentence = "I love JavaScript and JavaScript is awesome";
var firstReplace = sentence.replace("JavaScript","coding");
var allReplace = sentence.replace(/JavaScript/g,"JS");
var awesomeUpper = sentence.replace("awesome","AWESOME");
console.log(firstReplace);
console.log(allReplace);
console.log(awesomeUpper);

// Question 12
var num = 123.456789;
var round2 = num.toFixed(2);
var nearest = Math.round(num);
var floorVal = Math.floor(num);
var ceilVal = Math.ceil(num);
var fourDecimals = num.toFixed(4);
console.log(round2, nearest, floorVal, ceilVal, fourDecimals);

// Question 13
var rand1 = Math.floor(Math.random() * 100) + 1;
var rand2 = Math.random().toFixed(3);
var rand3 = Math.floor(Math.random() * 26) + 50;
console.log(rand1, rand2, rand3);

// Question 14
var n1 = Number("123");
var n2 = parseFloat("45.67");
var n3 = String(789);
var boolVal = Boolean("true");
console.log(n1, n2, n3, typeof boolVal, boolVal);

// Question 15
var now = new Date();
var y = now.getFullYear();
var m = now.getMonth();
var d = now.getDate();
var hr = now.getHours();
var formatted = y + "-" + (m+1).toString().padStart(2,'0') + "-" + d.toString().padStart(2,'0');
var christmas = new Date(2024, 11, 25);
console.log(y, m, d, hr, formatted, christmas);

// Question 16
function calculate(a, b, op) {
    switch(op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? "Error: Division by zero" : a / b;
        default: return "Invalid operator";
    }
}
console.log(calculate(10,5,'+'));
console.log(calculate(10,0,'/'));

// Question 17
var globalCounter = 0;
function incrementCounter() {
    var localCounter = 0;
    localCounter++;
    globalCounter++;
    console.log("Local counter:", localCounter);
    console.log("Global counter:", globalCounter);
}
incrementCounter();
incrementCounter();

// Question 18
function getDayName(n) {
    switch(n) {
        case 0: return "Sunday";
        case 1: return "Monday";
        case 2: return "Tuesday";
        case 3: return "Wednesday";
        case 4: return "Thursday";
        case 5: return "Friday";
        case 6: return "Saturday";
        default: return "Invalid day number";
    }
}
console.log(getDayName(3));

// Question 19
var count = 10;
while(count >= 1) {
    console.log(count);
    count--;
}
console.log("Blast off!");
var factorial = 1;
var j = 1;
while(j <= 5) {
    factorial *= j;
    j++;
}
console.log("Factorial of 5:", factorial);

// Question 20
var enteredPassword = "";
var attempts = 0;
var correctPassword = "secret123";
do {
    attempts++;
    if(attempts === 3) enteredPassword = "secret123";
} while(enteredPassword !== correctPassword && attempts < 5);
console.log(enteredPassword === correctPassword ? "Access granted" : "Access denied");

// Question 21
var numbers = [12, 45, 78, 23, 56, 89, 34];
var max = numbers[0];
for(var n of numbers) if(n > max) max = n;
var sumNumbers = 0;
for(var n of numbers) sumNumbers += n;
var avg = sumNumbers / numbers.length;
var greater50 = [];
for(var n of numbers) if(n > 50) greater50.push(n);
var reversed = [];
for(var i = numbers.length-1; i>=0; i--) reversed.push(numbers[i]);
console.log(max, avg, greater50, reversed);

// Question 22
function handleClick() {
    var username = document.getElementById("username").value;
    if(username === "") alert("Username cannot be empty");
    else {
        document.getElementById("greeting").textContent = "Welcome, " + username + "!";
        document.getElementById("username").value = "";
    }
}

// Question 23
function validateForm(email, password) {
    if(!email.includes("@")) { console.log("Error: Invalid email"); return false; }
    if(password.length < 8) { console.log("Error: Password too short"); return false; }
    return true;
}
console.log(validateForm("user@example.com","password123"));
console.log(validateForm("userexample.com","pass"));

// Question 24
function convertTemperature(value, unit) {
    var res;
    if(unit === "C") res = (value * 9/5) + 32;
    else if(unit === "F") res = (value - 32) * 5/9;
    else return "Invalid unit";
    return res.toFixed(1);
}
console.log(convertTemperature(25,"C"));
console.log(convertTemperature(77,"F"));

// Question 25
var cart = [];
function addItem(name, price) { cart.push({name, price}); }
function removeItem(name) { cart = cart.filter(item => item.name !== name); }
function calculateTotal() { return cart.reduce(function(sum,item){ return sum+item.price; },0); }
function applyDiscount(percent) { return calculateTotal() - (calculateTotal()*percent/100); }
function listItems() { return cart.map(function(item){ return item.name; }); }
addItem("Laptop", 999);
addItem("Mouse", 25);
console.log(listItems());
console.log(calculateTotal());
console.log(applyDiscount(10));
removeItem("Mouse");
console.log(listItems());
