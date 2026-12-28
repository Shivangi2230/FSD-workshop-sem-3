const EventEmitter = require('events');

const myEmitter = new EventEmitter();

myEmitter.on("greet", (name) => {
    console.log(`Hello ${name}! Welcome to Node.js`);
});

myEmitter.on("exit", () => {
    console.log("App Closed");
});

myEmitter.emit("greet", "Shivangi");
myEmitter.emit("exit");