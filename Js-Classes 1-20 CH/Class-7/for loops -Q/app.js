// Question / Answers 

// Q no.1
// Ans

for (var i = 1; i <= 10; i++) {
  console.log(i);
}



// Q no.2
// Ans


var tableNum = +prompt("ik number batao jiska table chahye")
var tableLenght = +prompt("abh os table ke lenght batao kaha tk chahye")

console.log("multiplication table of " + tableNum);
console.log("lenght of table " + tableLenght);

for (var i = 1; i <= tableLenght; i++  ){
    console.log(tableNum + " x " + i + " = " + tableNum * i);
    
}



// Q no.3
// Ans




var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (var i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}


for (var i = 0; i < fruits.length; i++) {
  console.log("Element at index " + i + " is " + fruits[i]);
}


// Q no.4
// Ans

// a)
console.log("counting");

for (var i = 1; i <= 15; i++) {
  console.log(i + ", ");
}

// b)
console.log("Riverse counting");
for (var i = 15; i >= 1; i--) {
  console.log(i + ", ");
}


// c)
console.log("Even 0 se 20 tk");
for (var i = 0; i <= 20; i += 2) {
console.log(i + ", ");
}


// d)
console.log("Odd");
for (var i = 1; i <= 19; i += 2) {
  console.log(i + ", ");
}



// e)
console.log("Series 2K sw lke 20K tk");
for (var i = 2; i <= 20; i += 2) {
  console.log(i + "k, ");
}




// Q no.5
// Ans


var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
var userOrder = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
var found = false;

for (var i = 0; i < bakeryItems.length; i++) {
  if (bakeryItems[i] === userOrder) {
    console.log(userOrder + " is available at index " + i + " in our bakery");
    found = true;
    break;
  }
}
if (found === false) {
  console.log("We are sorry. " + userOrder + " is not available in our bakery");
}





// Q no.6
// Ans


var A = [24, 53, 78, 91, 12];
var largest = A[0];

for (var i = 1; i < A.length; i++) {
  if (A[i] > largest) {
    largest = A[i];
  }
}
console.log("array ke items " + A);
console.log("array ka largest number hai " + largest);





// Q no.7
// Ans




var A = [24, 53, 78, 91, 12];
var smallest = A[0];

for (var i = 1; i < A.length; i++) {
  if (A[i] < smallest) {
    smallest = A[i];
  }
}
console.log("array ke items " + A);
console.log("array ka smallest number hai " + smallest);





// Q no.8
// Ans


for (var  i = 5; i <= 100; i += 5) {
console.log(i + ", ");

}














































