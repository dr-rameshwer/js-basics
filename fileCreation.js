const fs = require("fs"); // Import the 'fs' module for file operations terminal.
//fs is a built-in module in Node.js that allows you to interact with the file system.
fs.writeFileSync("greeting.txt", "Hello, World!");
// Write a greeting message to a file named 'greeting.txt'.
// writeFileSync is a synchronous method that writes data to a file.
console.log("Greeting message written to greeting.txt");
