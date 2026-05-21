// AND operator
let a = 6;
let b = 5;

let cond1 = a > b;
let cond2 = a == 7;
cond2 = a == 6;
console.log("cond1 && cond2= ",cond1 && cond2);    //false bacoz both should be true then result will be true
console.log("cond1 && cond2= ",cond1 && cond2);    //true


// OR operator
let x = 6;
let y = 3;

let case1 = x > y;
let case2 = x ==5;
console.log("case1 || case2= ",case1 || case2); // true bacoz one should be true then result will be true


// NOT
let c = 6;
let d = 4;

console.log ("!(6>4)", !(6 > 4));
