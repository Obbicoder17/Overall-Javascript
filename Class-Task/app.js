

// Q no.1

var age = Number(prompt("enter your age"))


if ( age <= 17){
    console.log("you are not eligible");
    
}else{
    console.log("you are eligible");
    
}



// Q no.2

var fullName = "muhammad hasan ashraf";
console.log(fullName);
console.log(fullName.toUpperCase());
console.log(fullName.length);
console.log(fullName.includes("hasan"));


// Q no.3

var number = 20;

if (number < 0){
    console.log("this value is negative");
    
}else if (number === 0){
    console.log(0);
    
}else {
    console.log("this number is positive");
    
}
if(number % 2 === 0){
    console.log("even hai");
    
}else{
    console.log("odd hai");
    
}


// Q no.4

for (var i = 0 ; i <= 5; i++){
    console.log(i*2);
    
}



// Q no.5

var arr = ["Ali", "Ahmed", "Sara", "Usman"]

console.log(arr);
console.log(arr.push("obaid"));
console.log(arr);
console.log(arr.shift());
console.log(arr);
console.log(arr.length);
console.log(arr);




// Q no.6


function calculateGrade (marks){
    if (marks >= 80){
        console.log("WOW A Grade");
        
    }else if (marks >= 70){
        console.log("Yehh B Grade");
        
    }else if (marks >= 60){
        console.log( " koi nhi C Grade");
        
    }else if (marks >= 50){
        console.log("next time better D Grade");
        
    }else{
        console.log("sorry yr Fail ho gy");
        
    }
}

calculateGrade(85);
calculateGrade(75);
calculateGrade(65);
calculateGrade(55);
calculateGrade(45);





// Q no.7

var numberArry = [10, 25, 30, 45, 50, 65, 70];

var sum = 0 ;
 for ( var i = 0; i < numberArry.length; i++){
    if(numberArry[i] > 30){
        console.log(numberArry[i]);
        
    }

sum += numberArry[i];

 }
var average = sum /numberArry.length;
console.log(sum);
console.log(average);




// Q no.8


var str = "javascript";
var count = 0;

for (var i = 0; i < str.length; i++) {
    console.log(str[i]);

    if (
        str[i] === "a" || str[i] === "e" ||str[i] === "i" ||str[i] === "o" ||str[i] === "u"
    ) {
        count++;
    }
}

console.log("Total vowels:", count);




// Q no.9


var numbers = [12, 45, 7, 89, 34, 2, 56];

var largest = numbers[0];
var smallest = numbers[0];

for (var i = 0; i < numbers.length; i++) {

    if (numbers[i] > largest) {
        largest = numbers[i];
    }

    if (numbers[i] < smallest) {
        smallest = numbers[i];
    }
}

console.log("Largest number:", largest);
console.log("Smallest number:", smallest);
















