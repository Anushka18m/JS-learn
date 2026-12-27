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