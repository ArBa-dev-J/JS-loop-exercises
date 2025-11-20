"use strict";


let a = +prompt("Writa a number");

function numberJoinFor(a) {
    let numberstring = "";

    for (let i = 0; i <= a; i++) {
        numberstring += "_" + i + "_";
    }
    return numberstring;
}

alert(numberJoinFor(a));