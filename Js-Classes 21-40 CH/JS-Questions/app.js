

// // Questions / Answers

// // Q no.1
// // Ans

// var firstName = prompt("Enter your first name");
// var lastName = prompt("Enter your last name")

// var fullName = firstName + " " + lastName ;

// alert("hello or kya hal hn " + fullName )




// // Q no.2
// // Ans

// var userFvrtMobile = prompt("What is your  favourite mobile Name")

// console.log(userFvrtMobile.length);




// // Q no.3
// // Ans


// var word = "pakistan";

// console.log(word.indexOf("n"));



// // Q no.4
// // Ans


// var secWord = "hello world";
// console.log(secWord.lastIndexOf("l"));




// // Q no.5
// // Ans


// var word = "pakistan";

// console.log(word.charAt(3));





// // Q no.6
// // Ans

// var firstName = prompt("Enter your first name");
// var lastName = prompt("Enter your last name")



// console.log(firstName.concat(" ", lastName));



// // Q no.7
// // Ans

// var fixWord = "hyderabad";
// console.log(fixWord);
// console.log(fixWord.replace("hyder", "islam"));




// // Q no.8
// // Ans

// var  paragraph = "Ali and Sami are best friends. They play cricket and football together.";
// console.log(paragraph.replaceAll("and", "&"));




// // Q no.9
// // Ans

// var num = "420";
// console.log(typeof num , num);

// var number = Number(num);
// console.log(typeof number , number);




// // Q no.10
// // Ans



// var userInput = prompt("Enter your word");
// console.log(userInput);
// console.log(userInput.toUpperCase());



// // Q no.11
// // Ans



// var userInput2 = prompt("Enter your word");
// console.log(userInput2);
// console.log(userInput2.slice(0 , 1).toUpperCase() + userInput2.slice(1).toLowerCase());




// // Q no.12
// // Ans


// var numberConvert = 35.35;
// console.log(numberConvert);
// var convertString = numberConvert.toString();
// console.log(convertString + " abh isme sw dot hata rh hn " + convertString.replace(".", ""));




// // Q no.13
// // Ans


// var username = prompt("enter username")
// var isvalid = true;
// for (var i = 0; i < username.length; i++){
//     var code = username.charCodeAt(i);

//     if (code === 33 || code === 44 || code === 46 || code === 64 ){
//         isvalid= false;
//         break;
//     }
// }
// if ( isvalid === false){
//  alert("Please enter a valid username");
// } else {
//     alert("Username is valid");
// }



// // Q no.14
// // Ans


// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var search = prompt("Welcome to  Bakery. kya chahye brother/sister?");
// var searchLower = search.toLowerCase();
// var found = false;

// for (var i = 0; i < A.length; i++) {
//     if (A[i].toLowerCase() === searchLower) {
//         alert(search + " is available at index " + i + " in our bakery");
//         found = true;
//         break;
//     }
// }

// if (found === false) {
//     alert("We are sorry. " + search + " is not available in our bakery");
// }





// // Q no.15
// // Ans

// var password = prompt("enter your password")
// var alphabet = false;
// var strtNumber = false;

// var firstChar = password.charAt(0);

// if (firstChar >= "0" && firstChar <= "9" ){
//     console.log("plha letter number ha please thk kro");
    
// }else if (password.length < 6){
//     console.log("yr 6 letters kaam nhi chlngy please letters brhao");
    
// }else {
//     for ( var i = 0; i < password.length; i++ ){
//         var ch = password.charAt(i);
//         if((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z")){
//             alphabet = true ;
//         }if (ch >= "0" && ch <= "9"){
//             strtNumber = true ;
//         }
//     }if ( alphabet === true && strtNumber === true){
//         console.log("sai h jne do" + password);
        
//     }else {
//         console.log("password sai nhi ha yr sai kro");
        
//     }
// }








// // Q no.16
// // Ans

// var uni = "University of pakistan";
// var arr = uni.split("");


// for ( var i = 0; i < arr.length; i++){
//     console.log(arr[i]);
    
// }







// // Q no.17
// // Ans



// var random = prompt("enter random value");
// console.log(random);
// var lastWord = random.charAt(random.length -1);
// console.log(lastWord);






// // Q no.18
// // Ans


// var line = "The quick brown fox jumps over the lazy dog";
// var lower = line.toLowerCase();
// console.log(lower);

// var array = lower.split(" ");
// console.log(array);

// var kitneHn = 0;
 
// for (var i = 0 ; i < array.length; i++){
//     if (array[i] === "the"){
//         kitneHn++;
//     }
// }
// console.log(kitneHn);







// // Q no.19
// // Ans



// var userNumber = Number(prompt("enter a number "));
// console.log(userNumber);
// console.log(Math.round(userNumber));
// console.log(Math.floor(userNumber));
// console.log(Math.ceil(userNumber));





// // Q no.20
// // Ans


// var userNumber = Number(prompt("enter a number "));
// console.log(userNumber);
// console.log(Math.round(userNumber));
// console.log(Math.floor(userNumber));
// console.log(Math.ceil(userNumber));






// // Q no.21
// // Ans



// var num = Number(prompt("enter a number"));
// console.log(num);

// var absolute = Math.abs(num);
// console.log(absolute);





// // Q no.22
// // Ans



// var diceValue = Math.floor(Math.random() * 6) + 1;

// console.log(diceValue);






// // Q no.23
// // Ans




// var coinValue =  Math.floor(Math.random() * 2) + 1;
// console.log(coinValue);

// if (coinValue === 2){
//     console.log("its head");
    
// }else {
//     console.log("its tail");
    
// }








// // Q no.24
// // Ans



// var randomNum = Math.floor(Math.random() * 100) + 1;
// console.log(randomNum);





// // Q no.25
// // Ans



// var weight = prompt("Enter your weight in kilograms");
// weight = parseFloat(weight);

// console.log(weight);



// // Q no.26
// // Ans


// var secretNum = Math.floor(Math.random() * 10) + 1;
// var userGuess = Number(prompt("Guess the secret number between 1 and 10"));


// if (userGuess === secretNum) {
//     alert("Congratulations! You guessed the secret number: ");
// } else {
//     alert("Sorry! The secret number was wrong Try again!");
// }







// // Q no.27
// // Ans


// var date = new Date();
// console.log(date);




// // Q no.28
// // Ans


// var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// var now = new Date();
// var currentMonth = months[now.getMonth()];

// alert("Current month: " + currentMonth);





// // Q no.29
// // Ans


// var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// var now = new Date();
// var today = days[now.getDay()];

// alert("Today is " + today.slice(0, 3));




// // Q no.30
// // Ans


// var now = new Date();
// var day = now.getDay();

// if(day === 0 || day === 6){
//     console.log("oh aj tau chtti ha ");
    
// }else{
//     console.log("yr kaam pr jna ha ");
    
// }





// // Q no.31
// // Ans


// var now = new Date();
// var date = now.getDate();

// if (date < 16){
//     console.log("abhi month ka start chl rh ha");
    
// }else{
//     console.log("abhi end chl rh ha month ka");
    
// }





// // Q no.32
// // Ans



// var now = new Date();

// var milis = now.getTime();
// console.log(milis);
// var minutes = milis / (1000 * 60);
// console.log(minutes);







// // Q no.33
// // Ans



// var now = new Date();
// var hours = now.getHours();
// console.log(hours);


// if(hours < 12){
//     console.log("AM ho rh ha bhai");
    
// }else{
//     console.log("PM ho rh ha bhai");
    
// }





// // Q no.34
// // Ans


// var ltrdate = new Date(2020, 11, 31);
// console.log(ltrdate);





// // Q no.35
// // Ans

// var ramadan = new Date(2015, 5, 18);
// var todayDate = new Date();

// var minus = todayDate.getTime() - ramadan.getTime();
// console.log(minus);

// var daysConvert = Math.floor(minus / (1000 * 60 * 60 * 24));
// console.log(daysConvert);





// // Q no.36
// // Ans


// var beginingDate = new Date(2015, 0, 1);
// var refrence = new Date();
// var diff = refrence.getTime() - beginingDate.getTime();
// console.log(diff);
// var seconds = Math.floor(diff/ 1000)

// console.log(seconds);





// // Q no.37
// // Ans

// var now = new Date();
// console.log(now);

// now.setHours(now.getHours() -1);
// console.log(now);





// // Q no.38
// // Ans

// var now = new Date();
// console.log(now);

// now.setFullYear(now.getFullYear() -100);
// console.log(now);




// // Q no.39
// // Ans


// var age = Number( prompt("enter your age"));
// var now = new Date();

// var currentYear = now.getFullYear();
// console.log(currentYear);

// var birthYear = currentYear - age;
// console.log(birthYear);



// Class practice
// signup logic create

var username = prompt("enter your name");
var age = Number(prompt("enter your age"));
var email = prompt("enter your email");
var password = prompt("enter your password");


let users = []

let userdata = {
username:username,
age:age,
email:email,
password:password,



}

function signup() {
    if(userdata.username || userdata.age || userdata.email || userdata.password){
        console.log("please sari answers fill kro");
        
    }
    
    return
}


signup()
console.log(userdata);

users.push(userdata)

console.log(users);
















