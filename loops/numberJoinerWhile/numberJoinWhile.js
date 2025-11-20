"use strict";


let a = +prompt("Writa a number");


function numberJoin(a) {
     let result = "";
     let i = 1
     while (i <= a) {
          result += "_" + i + "_";
          i++
     }

     return result;
}

console.log(numberJoin(a));

