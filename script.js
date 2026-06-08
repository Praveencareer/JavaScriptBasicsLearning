//Calculator Task

let num1 = 20;
let num2 = 10;
let operator = "+";

if(operator === "+"){
    console.log(num1+num2);
}
else if(operator === "-"){
    console.log(num1-num2);
}
else if(operator === "*"){
    console.log(num1*num2);
}
else if(operator === "/"){
    if(num2!== 0){
        console.log(num1/num2);
    }
    else{
        console.log("Cannot divide by zero");
    }
}
else if(operator === "%"){
    console.log(num1%num2);
}
else{
    console.log("Invalid operator");
    
}



// Students Performance Task

let marks = 80;
let bonusMarks = 5;
marks += bonusMarks;
let grade;
let result;
let remarks;

if(marks>=90 && marks<=100){
    grade = "Grade A";
}
else if(marks>=70 && marks<=89){
    grade = "Grade B"
}
else if(marks>=50 && marks<=69){
    grade = "Grade C"
}
else if(marks>=0 && marks<=50){
    grade = "Grade F"
}
else{
    console.log("Invalid mark");
}

result = marks>= 50 ? "Pass" : "Fail"

switch (grade) {
    case "Grade A":
        remarks = "Excellent!";
        break;
    case "Grade B":
        remarks = "Good";
        break;
    case "Grade C":
        remarks = "Average";
        break;
    case "Grade F":
        remarks = "Needs Improvement";
        break;
    default:
        console.log("Invalid Grade");
        break;
}

console.log(marks);
console.log(grade);
console.log(result);
console.log(remarks);

