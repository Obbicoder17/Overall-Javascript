// Question / Answers 

// Q no.1
// Ans


var studentsNames = [];





// Q no.2
// Ans


var studentsNames2 = new Array();


// Q no.3
// Ans



var names = ["obaid", "saboor", "abdullah"]



// Q no.4
// Ans



var number = [10, 20, 30, 40];





// Q no.5
// Ans



var booleanArray = [true, false, true, false];





// Q no.6
// Ans


var mixedArray = ["Ali", 20, true, "Karachi"];




// Q no.7
// Ans


var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "PhD"];

console.log(qualifications);



// Q no.8
// Ans



var studentsNames = ["Michael", "john", "tony"]
var scores = [230, 320, 480];
var totalmarks = 500;


console.log("score of " + studentsNames [0] + " is " + scores[0] + " percentage " + (scores[0]/ totalmarks * 100) + "%");
console.log("score of " + studentsNames [1] + " is " + scores[1] + " percentage " + (scores[1]/ totalmarks * 100) + "%");
console.log("score of " + studentsNames [2] + " is " + scores[2] + " percentage " + (scores[2]/ totalmarks * 100) + "%");




// Q no.9
// Ans


var colors = ["Red", "Green" , "Blue"]
console.log("original " + colors );



// a)
var colorStart = prompt("knsa color add krna hai start ma")
colors.unshift(colorStart);
console.log("add krne k bad start" + colors );


// b)
var colorEnd = prompt("knsa color add krna hai end ma")
colors.push(colorEnd)
console.log("add krne ka bad end ma" + colors);


// c)
colors.unshift("pink" , "yellow");
console.log("doo or add krne k bad shoro ma " + colors);



// d)
colors.shift();
console.log("phla wla delete krne k bad  " + colors  );



// e)
colors.pop();
console.log("akhir wala delete krne k bad " + colors);



// f)
var addKrna = Number(prompt("knse index pr add krna hai"))
var colorAdd = prompt("knsa color add krna hai is index pr")
colors.splice(addKrna, 0 , colorAdd)



// g)
var deleteKrna = Number(prompt("knse index pr sw delete krna hai color"))
var kitneDeleteKrna = Number(prompt("kitne delete krne hn"))
colors.splice(deleteKrna , kitneDeleteKrna )

console.log("delete krne k bad " + colors);




// Q no.10
// Ans


var score = [320, 230, 480, 120];
console.log("students k score without sort " + score);

score.sort();
console.log("students k score with sort " + score);




// Q no.11
// Ans


var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
console.log(cities);

var selectedCities = cities.slice(2 , 5);
console.log("selectedcities list " + selectedCities);





// Q no.12
// Ans


var arr = ["This ", " is ", " my ", " cat"];

console.log("array " + arr);

console.log("string wala array " + arr.join(""));



// Q no.13
// Ans


var queue = [];

queue.push("Keyboard");
queue.push("Mouse");
queue.push("Printer");
queue.push("Monitor");

console.log("FIFO " + queue);

console.log("out " + queue.shift());
console.log("out " + queue.shift());
console.log("out " + queue.shift());
console.log("out " + queue.shift());



// Q no.14
// Ans


var stack = [];

stack.push("Keyboard");
stack.push("Mouse");
stack.push("Printer");
stack.push("Monitor");
console.log("LIFO " + stack);


console.log("out " + stack.pop());
console.log("out " + stack.pop());
console.log("out " + stack.pop());
console.log("out " + stack.pop());



// Q no.15
// Ans



var companies = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<select>");
document.write("<option>" + companies[0] + "</option>");
document.write("<option>" + companies[1] + "</option>");
document.write("<option>" + companies[2] + "</option>");
document.write("<option>" + companies[3] + "</option>");
document.write("<option>" + companies[4] + "</option>");
document.write("<option>" + companies[5] + "</option>");
document.write("</select>");




// Q no.16
// Ans




var arr = [[], [], []];





// Q no.17
// Ans


var matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];

console.log(matrix);











