  var num1 = Number(prompt("Enter first number"));

  var input = prompt("Enter operator and second number (example: + 5)");

  var operator = input[0];
  var num2 = Number(input.slice(2));

  var result;

  if (operator === "+") {
    result = num1 + num2;
  } 
  else if (operator === "-") {
    result = num1 - num2;
  } 
  else if (operator === "*") {
    result = num1 * num2;
  } 
  else if (operator === "/") {
    result = num1 / num2;
  } 
  else {
    document.write("Invalid Operator");
  }

  document.write("Result is: " + result);