const EventEmitter = require("events");

const myEmitter = new EventEmitter();


myEmitter.on("greet", () => {
    console.log("Hello! Welcome to Node.js");
});


myEmitter.on("exit", () => {
    console.log("Exiting application");
});

console.log("Program started");


myEmitter.emit("greet");


setTimeout(() => {
    console.log("setTimeout executed");
}, 0);

setImmediate(() => {
    console.log("setImmediate executed");
});

process.nextTick(() => {
    console.log("process.nextTick executed");
});


myEmitter.emit("exit");

console.log("Program ended");