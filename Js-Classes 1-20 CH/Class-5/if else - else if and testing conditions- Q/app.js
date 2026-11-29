Question / Answers 

// Q no.1
// Ans


var character = prompt("enter your  character ")
var code = character.charCodeAt(0);

if(code >= 48 && code <= 57){
    console.log("ye ik  number hai ");

    
}else if ( code >= 65 && code <= 90 ){
    console.log("ye uppercase letter hai ");
    
}else if (code >= 97 && code <= 122){
    console.log("ye lower case letter hai");
    
}else {
    console.log("ye na koi number hai or na he letter hai");
    
}





// Q no.2
// Ans


var num1 = Number(prompt("apna phla integer batao"));
var num2 = Number(prompt("apna dosra integer batao"))

if(num1 > num2){
    console.log(num1 + "ye bara hai ");
    
}else if (num2 > num1){
    console.log(num2 + "ye chota hai");
    
}else {
    console.log("dono bara bar hn");
    
}



// Q no.3
// Ans


var num = Number(prompt("Enter a number:"));

if (num > 0) {
  console.log("Number  positive hai");
} else if (num < 0) {
  console.log("Number  negative hai");
} else {
  console.log("Number  zero hai ");
}





// Q no.4
// Ans


var letter = prompt("Enter a character:").toLowerCase();

if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
  console.log(true);
} else {
  console.log(false);
}




// Q no.5
// Ans


var correctPassword = "123456";
var userPassword = prompt("enter your password")


if (userPassword === "") {
  console.log("please enetr your password");
  
}else if ( userPassword === correctPassword ){
  console.log("mubarak hoo sai password dya hai");
  
}else {
  console.log("yr galat password hai sai batao");
  
}





// Q no.6
// Ans



var greeting;
var hour = 13;
if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}
console.log(greeting);






// Q no.7
// Ans



var time = Number(prompt("enter time in 24-h our format e.g. 1900:"))


if (time >= 0 && time < 1200) {
  console.log("Good morning!");
} else if (time >= 1200 && time < 1700) {
  console.log("Good afternoon!");
} else if (time >= 1700 && time < 2100) {
  console.log("Good evening!");
} else if (time >= 2100 && time <= 2359) {
  console.log("Good night!");
} else {
  console.log("Invalid time");
}












































