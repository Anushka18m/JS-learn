let score = 33

console.log(typeof score)
console.log(typeof (score))

let marks ='55abc' // here inverted comma make it string type
console.log(typeof marks)

// for conversion write datatype starting with Capital letters
let valueInNumber = Number(marks)  // conversion
console.log(typeof valueInNumber)  // converted
console.log( valueInNumber)  // NaN Not A Number 

// dont rely completely on data type as its converted t number but the value is NaN
// "33" ->33
// "33abc" -> NaN
// true-> 1 ; false ->0 
// Null -> 0

let isLoggedIn = "nj"

let valueInboolean = Boolean(isLoggedIn)
console.log(valueInboolean)

// 1-> true ; 0 => false
// empty string  " " -> fasle; "xyz"-> true 


let somenumber = 34
let stringNumber = String(somenumber)
console.log(stringNumber)
console.log(typeof stringNumber)

/* ***********^^^^^***OPERATIONS***^^^^^************ */
let value = 4
let negvalue = -value
console.log(negvalue)

console.log(2+3)
console.log(2-3)
console.log(2*3)
console.log(2**3) // 2 ki power 3
console.log(2%3) // remainder or modulous

let str1 = "anushka"
let str2 = "_mishra"

str3 = str1 + str2
console.log(str3);

console.log("1" + 2);
console.log(1 + "2");
console.log('1' + 2 + 2);
console.log(1 + 2 + "2");
// if initial string then all s considered as string and if initially num then aded like number
// try to write more clean code with brackets

let gamecounter= 100
gamecounter++
console.log(gamecounter);
// prefix and postfix increamental works differently
