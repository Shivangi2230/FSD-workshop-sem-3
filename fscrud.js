const Fs = require('fs');

Fs.writeFileSync('Text.txt', 'This is Exp 2 of FSD', 'utf-8');
console.log('File created');

let data = Fs.readFileSync('Text.txt', 'utf-8');
console.log(`Data: ${data}`);

Fs.appendFileSync('Text.txt', '\nThis is the appended data', 'utf-8');

data = Fs.readFileSync('Text.txt', 'utf-8');
console.log(`Data after appending:\n${data}`);

Fs.writeFileSync('NewFile.txt', 'This is a new file', 'utf-8');
console.log('File created');

Fs.unlinkSync('NewFile.txt');
console.log('File deleted');

Fs.mkdirSync('FOLDER');
console.log('Folder created');

Fs.rmdirSync('FOLDER');
console.log('Folder deleted');

if (Fs.existsSync('Text.txt')) {
    console.log('File exists');
} else {
    console.log('File does not exist');
}