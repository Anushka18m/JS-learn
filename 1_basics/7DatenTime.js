// DATES 
let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString());
// console.log(myDate.toISOString());
// console.log(myDate.toJSON());

console.log(typeof myDate);
 
let mycreatedDate = new Date (2027,0,2) // month Index is stored so 0 is JAn 1 is Feb
// console.log(mycreatedDate.toDateString ());

let mycreatedDate2 = new Date (2027,0,2,5,3) // month Index is stored so 0 is JAn 1 is Feb
let mycreatedDate3 = new Date ("2022-01-15") // in String Jan is 01 only
// als there is MM-dd-yyyy format
console.log(mycreatedDate3.toLocaleString ());


let mytimeStamp = Date.now()
// console.log(mytimeStamp); // gives in miliisecond
// console.log(mycreatedDate2.getTime());

console.log(Math.floor(Date.now ()/ 1000)); // gives smaller value and decimal can be removed by floor or round

let example = new Date()
console.log(example.getMonth()); //gves month in Index DEc so gives 11
console.log(example.getDate());  // gives date

console.log(myDate.toLocaleString('default', {
    weekday: "long"
}));