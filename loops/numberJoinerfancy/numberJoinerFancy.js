"use strict";


let a = +prompt("Writa a number");
let joiner = prompt("Write a joiner which separates numbers");

function numberJoin(a, joiner) {
     let result = "";
     let i = 1
     while (i <= a) {
          result +=  i + joiner;
          i++
     }

     return result;
}

console.log(numberJoin(a, joiner));
