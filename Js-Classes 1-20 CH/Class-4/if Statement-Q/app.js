// Question / Answers 

// Q no.1
// Ans

var city = prompt( "enter your city name");

if ( city === "karachi" ) {
    console.log("welcome to karachi the city of lights");
    
}




// Q no.2
// Ans


var gender = prompt("enter your gender");

if (gender === "male"){
    console.log("good morning sir");
    
}else if (gender === "female"){
    console.log("good morning mam");
    
}




// Q no.3
// Ans


var signal = prompt("Enter signal color:");
if (signal === "red") {
    console.log("stop");
} else if (signal === "yellow") {
    console.log("almost ");
} else if (signal === "green") {
    console.log("Move ");
}



// Q no.4
// Ans



var fuel = Number(prompt("kitna petrol rhta hai car ma :"));
if (fuel <= 0.25) {
    console.log("Please refill the petrol in your car");
}




// Q no.5
// Ans



// a)
var a = 6 ;
 if (++a === 7 ){
    alert("given condition for variable a is true")
 }

// b)
var b = 55 ;

if (b++ === 56){
    alert("given condition for variable a is false")
}



// c)
var c = 13 ;

if(c++ === 14){
    alert("condition 1 is ture")
}

if(c === 14){
    alert("condition 2 is ture")
}

if(++c < 15){
    alert("condition 3 is ture")
}

if (c === 15){
    alert("condition 4 is ture")
}


// d)
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if ( totalCost === laborCost + materialCost){
    alert("the cost equals");
}




// e)
if (true) {
    alert("True");
}
if (false) {
    alert("False");
}


// f)
if ("car" < "cat") {
    alert("car is smaller than cat")
}




// Q no.6
// Ans

 

var sub1 = Number(prompt("enter marks of subject 1  "))
var sub2 = Number(prompt("enter marks of subject 2  "))
var sub3 = Number(prompt("enter marks of subject 3  "))
var totalmarks = Number(prompt("enter total marks "))

var obtainedmarks = sub1 + sub2 + sub3 ;
var percentage = (obtainedmarks / totalmarks) * 100 ;


var grade; 
var remarks;

if (percentage >= 80){
    grade = "A-one"
    remarks = "Excellent"
}else if (percentage >= 70){
 grade = "A"
    remarks = "Good"

}else if (percentage >= 60){
 grade = "B"
    remarks = "better"

}else if (percentage >= 50){
 grade = "C"
    remarks = "Or mehnat kro "

}else {
    grade = "fail";
    remarks = "sorry";
}

document.write("<h1>Marks Sheet</h1>");
document.write("Total marks: " + totalmarks + "<br>");
document.write("Marks obtained: " + obtainedmarks + "<br>");
document.write("Percentage: " + percentage + "%" + "<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks);





// Q no.7
// Ans


var myNumber = 9 ;
var userGuess = Number(prompt("Guess the secret number (1 to 10 )"))

if (userGuess === myNumber){
    console.log("perfect yr sai batya ");
    
}else if (userGuess <= 5 ){
    console.log("dor ho bht ");
    
}else if (userGuess <= 8 ){
    console.log("kareeb ho ");
    
}else if (userGuess >= 10 ){
    console.log("agy nkl gy ho ");
    
}




// Q no.8
// Ans


var userDivisibleNumber = Number(prompt("Enter a number "))

if (userDivisibleNumber % 3 === 0){
    console.log("number divisible hogya 3 sw");
    
}







// Q no.9
// Ans


var usrNmbr = Number(prompt("enter a number"));
if (usrNmbr % 2 === 0 ){

    console.log("even number");
    
}else {
    console.log("odd number");
    
}




// Q no.10
// Ans




var userTemperature = Number(prompt("enter your current temperature"))

if(userTemperature > 40){
    console.log("bht grmi hai");
    
}else if (userTemperature > 30 ){
    console.log("weather sai hai ");
    
}else if (userTemperature > 20 ){
    console.log("weather thura thanda hai ");
    
}else if (userTemperature > 10 ){
    console.log("omg aj bht sardi hai  ");
    
}




// Q no.11
// Ans


var num1 = Number(prompt("enter first number "))
var num2 = Number(prompt("enter second number "))
var opertaion = prompt("enter operation ( + , - , * , / , % ):")


if(opertaion === "+"){
    console.log(num1 + num2);
    
}else if (opertaion === "-"){
    console.log(num1 - num2);
    
}else if (opertaion === "*"){
    console.log(num1 * num2);
    
}else if (opertaion === "/"){
    console.log(num1 / num2);
    
}else if (opertaion === "%"){
    console.log(num1 % num2);
    
}else {
    console.log("invalid operation");
    
} 




















