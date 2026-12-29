const score = 400 
// console.log(score);

const balance = new Number (499) // here specifivally described to be number hence shows the type as well
// console.log(balance); 
// console.log(balance.toString()); // converts to string
// console.log(balance.toFixed(2)); // converts to fix decimal places like 499.00

const otherNum = 23.748
// console.log(otherNum.toPrecision(2)); // here precision r round off to starting 2 values here 24
const otherNumTwo  = 123.748
// console.log(otherNumTwo.toPrecision(3)); /// round off to 3 digits hence 124
const otherNumThree  = 123.875
// console.log(otherNumThree.toPrecision(4)); /// round off to 4 digits hence 123.9

const hundreds = 1000000
// console.log(hundreds.toLocaleString()); // provides commas acc to US standards
// console.log(hundreds.toLocaleString("en-IN")); // provides commas acc to Indian standards


//=================  MATHS  ==================

// console.log(Math); // M capital cuz it is a default key in js
// console.log(Math.abs(-5)); // gives absolute Value
// console.log(Math.round(4.86)); // round off value
// console.log(Math.ceil(4.2)); // top value lil more than 4 so jumps to 5
// console.log(Math.floor(4.9)); // bottom value 
// console.log(Math.min(4,2,7,9)); // min value of array

console.log(Math.random()); // always gives value between 0 and 1
console.log(Math.random() * 10 ); //value b/w 1 to 9 but what if its 0.04 then after multiply its 0.4 
// ao we add 1 to avoid
console.log((Math.random()*10) +1);
console.log(Math.floor(Math.random()*10) +1); // round off

const min = 10
const max = 20 
console.log(Math.floor(Math.random()*(max - min + 1)) + min); // multiply with the range plus 1 to avoid 0 and  plus min value 
// if random value is 0.4357then after multiply it still zero thats why we add 1 
// and to make sure its in range we add min value    

