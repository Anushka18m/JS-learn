// ARRAYS is an Object can store a collection of multiple datatype item on a single variable
// () Paranthesis
// [] Brackets
// {} Braces
const myArr = [ 1,2,4,5, true, "anushka"] 
console.log(myArr[2]);
// JS Arrays are Resizable
// JS Array copy are Shallow Copy : properties share the same reference point

// A DEEP COPY of an object is a copy whose properties do not share the same reference point

 const myArr2 = new Array (3,44, false,'as',7)

 // ARRAY METHODS 
//  myArr.push(6) // adds a new element at the last of the array
//  myArr.pop() // removes the last element of the array
//  console.log(myArr);
  //myArr.unshift(9) // 9 gets added at the start of the array
  // all the values shift by one place so time consuming 
  myArr.shift()  // removes the first element of the array
  console.log(myArr.includes(9)); // check if it includes
  console.log(myArr.indexOf(19)); // doesnt exist hence -1

  const newArr = myArr.join() // converts to string
//   console.log(newArr);
 console.log(typeof newArr); // string
  
  console.log(myArr); 

  // SLICE & SPLICE ===========

  console.log("A" , myArr)
  const myn1 = myArr.slice(1,3) // index 1 included and 3 not included
  console.log(myn1);
  console.log("B" , myArr)

  const myn2 = myArr.splice(1,3) // includes end value index as well
console.log(myn2);
console.log("c", myArr); // it gives the rest left out elements, basically joins them

// SPLICE MANIPULATES the Original Array
// i.e it changes the array
// changes the original element
// after splice it will give the element with index 0,4,5,.. and group it together
