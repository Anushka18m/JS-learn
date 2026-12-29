const name = "anushka"
const age = 20

 console.log(name +" " + age );
//  this is the outdated method 

// String interpolation : BackTicks Concept
console.log(`hello my name is ${name} and my age is ${age}`);

// We use ` ` to write complete string and will use ${} to inject variables in it.


const gameName = new String('anushka-gf')
console.log(gameName[0]); // access the zero th key
console.log(gameName.__proto__);

console.log(gameName.length); // gives length of string
console.log(gameName.toUpperCase()); // this ddnt change the original value cuz
console.log(gameName.charAt(2)); // tells us character at position 2
console.log(gameName.indexOf('n')); // tells us position of the character.


const newString = gameName.substring(0,5) // last is not included
console.log(newString);

const anotherString = gameName.slice(-7, 4)
console.log(anotherString);


const neStringtwo = "   anush  "
console.log(neStringtwo);
console.log(neStringtwo.trim());  // trim removes the starting nad ending spaces

const url = "https:/anushka.com/anushka%20mishra"

console.log(url.replace('%20' , ' ')) // replace will replace the thng by the desied thing u want like space or dash

console.log(url.includes('anushka'))
console.log(url.includes(' pretty'))
 
console.log(gameName.split('-')); // this will split the string based on the seperator provided ; here -
// and will convert it into array


