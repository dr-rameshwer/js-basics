//Basics of JavaScript

var greeting = "Hello, World!";

// variable declaration
// terminal.
console.log(greeting);
// This code declares a variable 'greeting' and assigns it a string value.
// It then prints the value of 'greeting' to the console.
// This is the first application file.
// You can run this file using Node.js by executing `node jsBasics.js` in your

var studentName = "Rameshwer";
var age = 25;
var isStudent = true;

// note the no type declaration in JavaScript
// variable declaration

function welcomeUser(userName, userAge, studentStatus) {
  return console.log(
    `Welcome ${userName}, you are ${userAge} years old. Student status: ${studentStatus}`
  );
  // This function takes three parameters: userName, userAge, and studentStatus.
  // It prints a welcome message using these parameters.
}
welcomeUser(studentName, age, isStudent);
// function declaration
// This code declares a function 'welcomeUser' that takes three parameters: userName, userAge, and studentStatus.
// It then prints a welcome message using these parameters.
// terminal.
// You can run this file using Node.js by executing `node jsBasics.js` in your

// var vs let vs const
let city = "Kathmandu";
// 'let' allows you to declare a variable that can be reassigned later.
const country = "Nepal";
// 'const' declares a constant variable that cannot be reassigned.

var cityNew = "Pokhara"; // This will not cause an error, as 'var' can be redeclared.
// console.log(city); // This will print "Pokhara" because 'var' allows redeclaration.
console.log(`City: ${city}, Country: ${country}, new city is ${cityNew}`); // terminal.

// var is function-scoped or globally scoped, while let and const are block-scoped.
// in simple terms, 'var' can be redeclared and updated,
// while 'let' can be updated but not redeclared,
// and 'const' cannot be updated or redeclared.

// Arrow functions
const addNumbers = (a, b) => {
  return a + b;
};
// This is an arrow function that takes two parameters, a and b, and returns their sum

const multiplyNumbers = (a, b) => a * b;
// This is a concise arrow function that takes two parameters, a and b, and returns their product
console.log(`Sum: ${addNumbers(5, 10)}, Product: ${multiplyNumbers(5, 10)}`);
// This code calls the addNumbers and multiplyNumbers functions with arguments
// 5 and 10, and prints the results to the console.
//{} not required for single line arrow functions

// () not rquired for single line arrow function with single parameter
const square = (x) => x * x;
// This is an arrow function that takes one parameter x and returns its square
console.log(`Square of 5: ${square(5)}`);
// This code calls the square function with the argument 5 and prints the result to the console

// objects in js
const person = {
  name: "Rameshwer",
  age: 25,
  isStudent: true,
};
console.log(person);

// This code declares an object 'person' with properties name, age, and isStudent.
// It then prints the object to the console.
console.log(
  `Name: ${person.name}, Age: ${person.age}, Student: ${person.isStudent}`
);
// This code accesses the properties of the 'person' object and prints them to theconsole.

// declarer function in objects
const student = {
  name: "Rameshwer",
  age: 25,
  isStudent: true,
  welcome: () => {
    return `Welcome ${this.name}, you are ${this.age} years old. Student status: ${this.isStudent}`;
  },
};
// This code declares an object 'student' with properties name, age, and isStudent,
console.log(student.welcome());
// and a method 'welcome' that returns a welcome message using the object's properties.
// The method is called and its result is printed to the console.

// if else and switch statements and loops
const number = 10;
if (number > 0) {
  console.log(`${number} is a positive number.`);
} else if (number < 0) {
  console.log(`${number} is a negative number.`);
} else {
  console.log(`${number} is zero.`);
}
// This code checks if the number is greater than 0, less than 0, or equal to 0.
// It prints a message indicating whether the number is positive, negative, or zero.
// switch statement
const day = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Invalid day");
}

// for loop
for (let i = 1; i <= 5; i++) {
  console.log(`Iteration ${i}: ${i * i}`);
}
// This code uses a for loop to iterate from 1 to 5 (inclusive) and prints the square of each iteration to the console.
// while loop
let count = 1;
while (count <= 5) {
  console.log(`Count: ${count}`);
  count++;
}
// This code uses a while loop to iterate from 1 to 5 (inclusive) and prints each iteration to the console.
// do while loop
let num = 1;
do {
  console.log(`Number: ${num}`);
  num++;
} while (num <= 5);
// This code uses a do-while loop to iterate from 1 to 5 (inclusive) and prints each iteration to the console.
// The do-while loop guarantees that the code inside the loop will execute at least once, even if the condition is false initially.
// This code demonstrates the use of if-else statements, switch statements, and loops in JavaScript.

//array in js

const fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits);
// This code declares an array 'fruits' with three elements: Apple, Banana, and
// Cherry. It then prints the array to the console.
console.log(`First fruit: ${fruits[0]}, Second fruit: ${fruits[1]}`);
// This code accesses the first and second elements of the 'fruits' array and
// prints them to the console.

for (let i = 0; i < fruits.length; i++) {
  console.log(`Fruit ${i + 1}: ${fruits[i]}`);
}

for (const fruit of fruits) {
  console.log(`Fruit: ${fruit}`);
}
// This code uses a for loop to iterate over the 'fruits' array and prints each
// fruit to the console. The loop uses 'let' for the index variable and 'const
// for the fruit variable to ensure that the values cannot be reassigned within
// the loop.

fruits.map((fruit, index) => {
  console.log(`Fruit ${index + 1}: ${fruit}`);
});
// This code uses the map method to iterate over the 'fruits' array and prints each
// fruit along with its index to the console. The map method creates a new array
// with the results of calling the provided function on every element in the array.

console.log(
  fruits.map((fruit) => {
    return "fruit = " + fruit;
  })
);
// This code uses the map method to create a new array where each fruit is prefixed with "fruit = "
// and then prints the new array to the console. The map method applies the provided function to
// each element in the 'fruits' array and returns a new array with the results.

fruits.forEach((fruit, index) => {
  console.log(`Fruit ${index + 1}: ${fruit}`);
});
// This code uses the forEach method to iterate over the 'fruits' array and prints each
// fruit along with its index to the console. The forEach method executes the provided function
// once for each element in the array, allowing you to perform operations on each element without
// creating a new array.

fruits.push("Mango");
// This code adds a new element "Mango" to the end of the 'fruits' array using the push method.
console.log(fruits);
// This code prints the updated 'fruits' array to the console after adding "Mango

fruits.pop();
// This code removes the last element from the 'fruits' array using the pop method.
console.log(fruits);
// This code prints the 'fruits' array to the console after removing the last element.

fruits.shift();
// This code removes the first element from the 'fruits' array using the shift method.
console.log(fruits);
// This code prints the 'fruits' array to the console after removing the first element.

fruits.unshift("Orange");
// This code adds a new element "Orange" to the beginning of the 'fruits' array using the unshift method.
console.log(fruits);
// This code prints the updated 'fruits' array to the console after adding "Orange".

fruits.splice(1, 1, "Grapes");
// This code removes one element at index 1 from the 'fruits' array and adds
// "Grapes" at that position using the splice method.
// splice(start, deleteCount);
// splice(start, deleteCount, item1);
console.log(fruits);
// This code prints the 'fruits' array to the console after modifying it with splice.

fruits.sort();
// This code sorts the 'fruits' array in alphabetical order using the sort method.
console.log(fruits);
// This code prints the sorted 'fruits' array to the console.

fruits.reverse();
// This code reverses the order of elements in the 'fruits' array using the reverse method.
console.log(fruits);
// This code prints the reversed 'fruits' array to the console.

fruits.filter((fruit) => fruit.startsWith("A"));
// This code filters the 'fruits' array to include only elements that start with "A" using the filter method.
console.log(fruits.filter((fruit) => fruit.startsWith("A")));
// This code prints the filtered array to the console, showing only fruits that start with "A".
// The filter method creates a new array with all elements that pass the test implemented by the provided
// function, in this case, checking if the fruit starts with "A".

fruits.find((fruit) => fruit.startsWith("B"));
// This code finds the first element in the 'fruits' array that starts with "B" using the find method.
console.log(fruits.find((fruit) => fruit.startsWith("B")));
// This code prints the found element to the console. The find method returns the value of the
// first element in the array that satisfies the provided testing function, or undefined if no values satisfy
// the testing function.

fruits.includes("Apple");
// This code checks if the 'fruits' array includes the element "Apple" using the includes method.
console.log(fruits.includes("Apple"));
// This code prints true or false to the console, indicating whether "Apple" is present in the 'fruits' array.
// The includes method determines whether an array includes a certain value among its entries, returning true or false as appropriate.

// This code demonstrates the basics of JavaScript, including variable declaration, function declaration,
// arrow functions, objects, arrays, and various array methods. It shows how to declare variables
// and functions, use arrow functions for concise syntax, create and manipulate objects, and work with
// arrays using methods like map, forEach, push, pop, shift, unshift,
// splice, sort, reverse, filter, find, and includes. The code also includes comments
// explaining each part of the code and how to run it using Node.js in the terminal.

//spread and rest operators
const numbers = [1, 2, 3, 4, 5];
const moreNumbers = [6, 7, 8, 9, 10];
const allNumbers = [...numbers, ...moreNumbers];
// ... operator is used to copy the existing element of the array
// when we neeed to insert the elements of one array into another array.
// we copy the existing elements of the array and then add the new elements to it.
// This code uses the spread operator (...) to combine two arrays, 'numbers' and 'moreNumbers',
// into a new array 'allNumbers'. The spread operator allows you to expand an iterable (like an array) into its individual elements.
console.log(allNumbers);

/*************  ✨ Windsurf Command 🌟  *************/
const Sum = ({ numbers }) => {
  const sum = numbers.reduce((acc, curr) => acc + curr, 0);
  return <p>The sum is {sum}</p>;
// This code prints the combined array 'allNumbers' to the console.
// The spread operator is useful for merging arrays or passing elements of an array as individual arguments to a function.
const sum = (...args) => {
  return args.reduce((acc, curr) => acc + curr, 0);
};
/*******  4e2f91b7-3c1b-40f1-aa8b-74be26de24b6  *******/
// This code defines a function 'sum' that takes a variable number of arguments using the rest operator (...args).
// The rest operator allows you to represent an indefinite number of arguments as an array
console.log(sum(1, 2, 3, 4, 5));
// This code calls the 'sum' function with multiple arguments and prints the result to the console
// The 'sum' function uses the reduce method to calculate the sum of all the arguments passed
// to it, starting with an initial value of 0. The reduce method applies a function
// against an accumulator and each element in the array (or arguments in this case) to reduce
// it to a single value, which in this case is the total sum of the numbers passed  to the function.
// The spread and rest operators are powerful features in JavaScript that allow for more flexible and concise code.
// The spread operator is used to expand elements of an iterable, while the rest operator is used
// to collect multiple arguments into an array. They are commonly used in functions, array manipulation,
// and object destructuring to simplify code and improve readability.
// This code demonstrates the use of spread and rest operators in JavaScript.

//rest operator in function parameters
function greet(name, ...messages) {
  console.log(`Hello, ${name}!`);
  // This function takes a name and a variable number of messages as arguments.
  // It prints a greeting message using the name and iterates over the messages to print each
  // message to the console.
  messages.forEach((message) => {
    console.log(`Message: ${message}`);
  });
}
// This code defines a function 'greet' that takes a name and a variable number of
// messages as arguments. The function prints a greeting message using the name and iterates
// over the messages to print each message to the console.
greet("Rameshwer", "Welcome to JavaScript!", "Enjoy coding!", "Have fun!");
// This code calls the 'greet' function with a name and multiple messages.
// The function prints a greeting message and each of the messages passed as arguments to the console.

//destructuring
const user = {
  username: "rameshwer",
  email: "dXsXt@example.com",
  age: 25,
};
// This code declares an object 'user' with properties username, email, and age.
const { username, email, age } = user;
// This code uses destructuring to extract the properties of the 'user' object into individual variables
console.log(`Username: ${username}, Email: ${email}, Age: ${age}`);
// This code prints the extracted variables to the console.

// This code demonstrates the use of destructuring in JavaScript to extract properties from an object.
//array destructuring
const colors = ["red", "green", "blue"];
// This code declares an array 'colors' with three elements: red, green, and blue
const [firstColor, secondColor, thirdColor] = colors;
// This code uses destructuring to extract the elements of the 'colors' array into individual variables
console.log(
  `First Color: ${firstColor}, Second Color: ${secondColor}, Third Color: ${thirdColor}`
);
// This code prints the extracted variables to the console.

// async and promises
const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data fetched successfully!");
    }, 2000);
  });
};
// This code defines a function 'fetchData' that returns a Promise.
// The Promise constructor takes a function with two parameters: resolve and reject.
// promise is a built-in object in JavaScript that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
// The resolve function is called when the asynchronous operation is successful, and the reject function is called
// when the operation fails. In this case, the Promise resolves successfully after 2 seconds with a success message.
// The fetchData function simulates an asynchronous operation using setTimeout, which delays the execution of the resolve function by 2 seconds.
// This is a common pattern in JavaScript for handling asynchronous operations, such as fetching data from an API or performing time-consuming tasks without blocking the main thread
// Inside the function, setTimeout is used to simulate an asynchronous operation that takes 2 seconds
// to complete. After 2 seconds, the resolve function is called with a success message.
fetchData()
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error("Error:", error);
  });
// This code calls the 'fetchData' function, which returns a Promise.
// The then method is used to handle the resolved value of the Promise, which is the success
// message returned by the resolve function. If the Promise is rejected, the catch method
// is used to handle the error. In this case, since the Promise resolves successfully,
// the then method is called with the success message as an argument.
// This code demonstrates the use of Promises in JavaScript to handle asynchronous operations.

// template literals
const name = "Rameshwer";
const age = 25;
// This code declares two variables: 'name' and 'age'.
const greetingMessage = `Hello, my name is ${name} and I am ${age} years old.`;
// This code uses template literals to create a greeting message that includes the values of 'name' and 'age'.
console.log(greetingMessage);
// This code prints the greeting message to the console.
// Template literals allow for easier string interpolation and multi-line strings in JavaScript.

// more on promises

const fetchData1 = () => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Done!");
    }, 1500);
  });
  return promise;
};

setTimeout(() => {
  console.log("Timer is done!");
  fetchData1()
    .then((text) => {
      console.log(text);
      return fetchData1();
    })
    .then((text2) => {
      console.log(text2);
    });
}, 2000);

console.log("Hello!");
console.log("Hi!");
//above code is an example of promises
// Promise chaining is a technique in JavaScript where multiple promises are chained together to form a sequence of asynchronous operations.
// In this code, the fetchData function returns a promise that resolves after 1.5 seconds with the text "Done!".
// The setTimeout function is used to simulate a delay before executing the code inside it.
// When the timer is done, it logs "Timer is done!" to the console and calls the fetchData function.
// The first then method is called when the promise returned by fetchData resolves,
// logging the resolved value (text) to the console and returning another promise from fetchData.
// The second then method is called when the second promise resolves, logging the resolved value (text2) to the console.
// This allows for a sequence of asynchronous operations to be performed in a controlled manner, where each operation waits for the previous one to complete before executing.
// The console.log statements outside
