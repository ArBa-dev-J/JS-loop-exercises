"use strict";


let n = +prompt("write a number");

function fizzbuzz(number) {
  let result = "";

  for (let i = 1; i <= number; i++) {
    if (i % 15 === 0) {
      result += "fizzbuzz";
    } else if (i % 3 === 0) {
      result += "fizz";
    } else if (i % 5 === 0) {
      result += "buzz";
    } else {
      result += ".";
    }
  }

  return result;
}
console.log(fizzbuzz(number));