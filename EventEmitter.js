const EventEmitter = require('events');

const myEmitter = new EventEmitter();

myEmitter.on('greet', (name) => {
    console.log(`Hello ${name}, welcome to Node.js`);
});

myEmitter.on('exit', () => {
    console.log('Application closed');
});

myEmitter.emit('greet', '2nd year');
myEmitter.emit('exit');



class Button extends EventEmitter {
}

const button = new Button();

button.on('click', () => {
    console.log('Button was clicked');
});

button.on('mouseover', () => {
    console.log('Mouse is over the button');
});

button.emit('click');
button.emit('mouseover');