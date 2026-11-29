var spec = prompt("Your species?", "human");
console.log(spec)

console.log("value kya de hai...",spec);
if(spec){
console.log("hey buddy")

}else{
    console.log("value nhi de kuch bhe");
    
}

var fullName = "M.Obaid"
var firstName = "M."
var lastName = "Obaid"


if(firstName +  lastName == fullName)
{
    console.log("name sai dya",fullName);
    
}else{
    console.log("name galat dya");
    
}




// Questions / Answers

// Q no.1
// Ans


var username = prompt("Enter your name")
alert("hello " + username + " kya hal hain " )

console.log(username);




// Q no.2
// Ans


var tableNum = prompt ("Enter a number for table")

if(tableNum === "" || tableNum === null) {
    tableNum = 5 ;
}
console.log(tableNum + "x1" + "=" + tableNum * 1);
console.log(tableNum + "x2" + "=" + tableNum * 2);
console.log(tableNum + "x3" + "=" + tableNum * 3);
console.log(tableNum + "x4" + "=" + tableNum * 4);
console.log(tableNum + "x5" + "=" + tableNum * 5);
console.log(tableNum + "x6" + "=" + tableNum * 6);
console.log(tableNum + "x7" + "=" + tableNum * 7);
console.log(tableNum + "x8" + "=" + tableNum * 8);
console.log(tableNum + "x9" + "=" + tableNum * 9);
console.log(tableNum + "x10" + "=" + tableNum * 10);





// Q no.3
// Ans


var subject1 = prompt("enter your first subject name")       
var subject2 = prompt("enter your second subject name")
var subject3 = prompt("enter your third subject name")

var totalMarks = 100;


var obtained1 = Number ( prompt("enter your obtained marks " + subject1 + ":"));
var obtained2 = Number ( prompt("enter your obtained marks " + subject2 + ":"));
var obtained3 = Number ( prompt("enter your obtained marks " + subject3 + ":"));

var totalObtainedMarks = obtained1 + obtained2 + obtained3 ;
var percantage = (totalObtainedMarks / 300) * 100 ;
console.log("total obtained " + totalObtainedMarks);
console.log("percentage " + percantage);





