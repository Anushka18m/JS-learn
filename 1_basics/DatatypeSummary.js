// Datattypes are primarily divided into two types based on how they are stored in the memory and how it's access from the memory

// primitive
// these are call by value, a copy is made and all the changes are done to copy 
// 7 type : String, Number , Boolean, Null , Undefined, Symbol, BigInt



// JavaScript is a dynamically typed language. This means that variable types are determined at runtime, and you do not need to explicitly declare the type of a variable before using it. You can assign different types of values to a variable during its lifetime.

// For example, in JavaScript, you can do the following:

// let x = 10; // x is now a number
// x = "Hello"; // x is now a string
// x = true; // x is now a boolean
// On the other hand, statically typed languages require you to declare the variable's type explicitly, and the type checking is done at compile-time, before the code is executed.

// Languages like Java, C++, and TypeScript are statically typed, and they require you to specify the variable type explicitly when declaring them:

// int x = 10; // x is a variable of type int
// String name = "John"; // name is a variable of type String
// JavaScript's dynamic typing allows for more flexibility but can lead to potential runtime errors if not handled carefully. Static typing, on the other hand, provides better type safety at the cost of some initial verbosity and strictness


const id = Symbol('1234')
const anotherId = Symbol ('1234') 
console.log(id === anotherId);  // even if the values is same symbol uniquely identifies

const bigNumber = 9234567890987654328n


// Reference type : memory reference of these values can be allocated 

// Arrays, Objects, Functions

// here dataype of all is object and of function is object function
const hero = ['ansuhka' , 'virag', 'red' ,'blue'] ;

let myObj = {
    name : "anushka",
    age: 20,
}

const myFunction = function(){
    console.log("helo world");

} 
console.log(typeof hero );


// Return type of variables in JavaScript
// 1) Primitive Datatypes
//        Number => number
//        String  => string
//        Boolean  => boolean
//        null  => object
//        undefined  =>  undefined
//        Symbol  =>  symbol
//        BigInt  =>  bigint

// 2) Non-primitive Datatypes
//        Arrays  =>  object
//        Function  =>  function
//        Object  =>  object




//++++++++++++++++++++++++++MEMORY++++++++++++++++++++++++++++++++

// Stack (Primitive) , Heap (Non-Primitive)
//if something is changed in STACK thne it doesnt affect the original vaue bcz a COPY of it is passed
// in HEAP changes done also changes the original value cux it takes reference from original only