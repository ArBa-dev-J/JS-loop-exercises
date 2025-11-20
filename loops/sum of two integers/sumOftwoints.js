"use strict";

let numberArray = [+prompt("Write an integer"), 
    +prompt("Write a seond integer")
];

function sumRangeLoop(numberArray) {
  const smallest = Math.min(...numberArray);
  const largest = Math.max(...numberArray);
  let sum = 0;
  for (let i = smallest; i <= largest; i++) {
    sum += i;
  }
  return sum;
}


alert(sumRangeLoop(numberArray));
