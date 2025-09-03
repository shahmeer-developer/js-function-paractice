// User se input lena (string aata hai, isliye Number banayenge) yahan number ki jaga "+" symbol bh use kia ja sakata ah
var marks = Number(prompt("Apne marks likho (0 - 100):"));

// Function banate hain
function grade(marks) {
  if (marks >= 80) {
    console.log("🏆 Grade A");
  } else if (marks >= 60) {
    console.log("👍 Grade B");
  } else if (marks >= 40) {
    console.log("🙂 Grade C");
  } else {
    console.log("❌ Fail");
  }
}

// Function call karo
grade(marks);




// function name(fname,lname){
// alert("my name is " + fname + lname)}
// name("hassan  ",  " ahmed")

// function userInput(){
//     var type=prompt("ap kya hisab krwana chahte hai")
//     var firstvalue =+prompt("apni pehli value add karain")
//     var secodvalue =+prompt("apni dosri value add karain")
// }
// function userInput(test,one,two)
// if(test==="add"||"addition"||"+"){
//     return oe+two
// }
// else if(test==="minus"|| "-"){
//     return one-two}
//     else {alert("aap ne number nahi diya")}

//     var a=userInput(type,firstvalue,secodvalue)
//     console.log(a)


function userInput(test, one, two) {
  if (test === "add" || test === "addition" || test === "+") {
    return one + two;
  } else if (test === "minus" || test === "-") {
    return one - two;
  } else {
    alert("Aap ne galat option diya hai");
    return null;
  }
}

// Pehle input lo
var type = prompt("Ap kya hisaab krwana chahte hain? (add / minus)");
var firstvalue = Number(prompt("Apni pehli value likhein:"));
var secondvalue = Number(prompt("Apni dosri value likhein:"));

// Function call karo
var result = userInput(type, firstvalue, secondvalue);

// Agar result null nahi hai to console me dikhao
if (result !== null) {
  console.log("Result: " + result);
  alert("Result: " + result);
}
