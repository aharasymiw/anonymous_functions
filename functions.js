// ###############################################################
// FUNCTIONS & ANONYMOUS FUNCTIONS?
// ###############################################################

// A normal function!
// We call these "named functions", because they have a name!
function functionName() {
  console.log("I'm an named function!");
}

// If give javascript a command that's just the function name, without the parentheses:
functionName;
// Javascript is just like: 'Yep, that's a function, cool story.'

// To call it, we use it's name and parentheses
functionName();

// Up next, we have an 'anonymous function', (because it has no name).
// We drop the word function, we don't give it a name, and we put a 'fat arrow' between the inputs and the function body.
// That makes it super hard to use.
// We have no way to call it!
(input) => {
  console.log("This is my input:", input);
  console.log("I'm an anonymous function, and don't have a name.");
  console.log("I was assigned to a variable though, so you can call me later, by doing: variableToStoreMyFunction();.")
};
// ^ There is litterally no way for me to run this function.

// I'm an anonymous function, but I'm being assigned to a variable called: variableToStoreMyFunction
const variableToStoreMyFunction = () => {
  console.log("I'm an anonymous function, and don't have a name.");
  console.log("I was assigned to a variable though, so you can call me later, by doing: variableToStoreMyFunction();.")
};

// You can do also do this without the 'fat arrow'
const variableToStoreADifferentFunction = function () {
  console.log("No one actually does it this way.");
}
// ^ No one actually does it this way.

// That way I can use it later!
variableToStoreMyFunction();
variableToStoreADifferentFunction();
// Javascript sees this variable: variableToStoreMyFunction, and tries to figure out what it is!
// Oh, it's a function!
// And the programmer put () after it!
// I better run it!
// And it runs the function.

// Why do it this way?
// Why create an anonymous function, and assign it to a variable, instead of just making a named function?
// 1) It's cool
// 2) It gets us used to anonymous functions, and anonymous functions are useful!
// 3) There are some very subtle differences, so there are times it would matter, but we won't run into those.



// ###############################################################
// WHY ANONYMOUS FUNCTIONS?
// ###############################################################

// (Spoiler: The answer is, they work great as callback functions)

// In the following examples, we'll use this array with myArray.map(), which takes in a callback function.
let myArray = [1, 2, 3, 4];

//  A 'normal' named function again!
function double(num) {
  return (num * 2);
}

// We can use it as a callback function!
const doubledArray = myArray.map(double);
console.log(doubledArray);

// However, if that's the only use we have for it... why bother giving it a name.
// We won't ever be reusing it.
// We often use anonymous functions when we need a callback function, instead of defining a function with a name, (and using that named function as the callback).
// Bonus!  We get define the anonymous function right were we need to use it:
const doubledArray2 = myArray.map((num) => { return (num * 2); });
console.log(doubledArray2);
// It's less typing!
// When we were using a named function (double), if we wanted to know what it did, we would need to go find that function in our code.
// With a little practice, anonymous functions are easier to read too.
// Everything is right here, I don't need to look elsewhere to see what it does.



// ###############################################################
// OTHER SYNTAX FOR ANONYMOUS FUNCTIONS
// ###############################################################

// With that background, this hopefully feels more manageable.
// Fortunately, (or maybe unfortunately) there are some other options for the syntax we use for anonymous functions.
// Those options can make our code shorter and more concise.
// That's awesome when you've already done a bunch of reading and writing code that uses anonymous functions.
// With a little experience, it actually makes our code more readable.
// But it does make it way harder to learn this stuff.

// If our callback function only has one input, we can skip the parenteses around it.
const doubledArray3 = myArray.map(num => { return (num * 2); });
console.log(doubledArray3);

// If our callback function only has one instruction in the function body, we can skip the curly braces around it.
// There are two 'gotchas' with this.
// You also have to drop the semicolon.
// And you have to drop the 'return' keyword.
// The 'return' still happens, it's just implied 🙄, as if JavaScript wasn't hard enough already.
const doubledArray4 = myArray.map((num) => num * 2);
console.log(doubledArray4);

// We can use both of those tricks at the same time. 
const doubledArray5 = myArray.map(num => num * 2);
console.log(doubledArray5);

// So, thanks to using anonymous functions as our callback functions, we've gone from this:
//     function double(num) {
//      return (num * 2);
//     }
//     const doubledArray = myArray.map(double);

// To this:
//     const doubledArray4 = myArray.map(num => num * 2 );

// Is it 'better'?
// That depends on preference.

// Is it shorter?
// Yes

// Do you need to be able to read, understand, and write it both ways?
// Yeah, you do.

// One last example...
let x = a => a * a;	//Example of single parameter & single line code
console.log(x(10));

// This is a good read if you want to know more:
// https://www.scaler.com/topics/javascript/anonymous-function-javascript/
