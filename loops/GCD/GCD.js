"use strict";

let intA = +prompt("Write an integer");
let intB = +prompt("Write a second integer");

function gcd(intA, intB) {
    if (intB == 0) {
        return intA;
    }return gcd(intB, intA % intB);
}

alert(gcd(intA, intB));