let num1 = Number(prompt("Enter first number"));
let num2 = Number(prompt("Enter second number"));
let choice = prompt("Enter operation (+, -, *, /)");

if(choice == "+"){
    console.log("Result:", num1 + num2);
}
else if(choice == "-"){
    console.log("Result:", num1 - num2);
}
else if(choice == "*"){
    console.log("Result:", num1 * num2);
}
else if(choice == "/"){
    console.log("Result:", num1 / num2);
}
else{
    console.log("Invalid operation");
}