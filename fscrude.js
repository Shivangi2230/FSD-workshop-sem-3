
const Fs = require('fs');

// Create a file
Fs.writeFileSync('Text.txt', 'This is Exp 2 of FSD', 'utf-8');
console.log('File created');

// Read a file
let data = Fs.readFileSync('Text.txt', 'utf-8');
console.log(`Data: ${data}`);

// Append data
Fs.appendFileSync('Text.txt', '\nThis is the appended data', 'utf-8');

data = Fs.readFileSync('Text.txt', 'utf-8');
console.log(`Data after appending:\n${data}`);

// Create new file
Fs.writeFileSync('NewFile.txt', 'This is a new file', 'utf-8');
console.log('File created');

// Delete file
Fs.unlinkSync('NewFile.txt');
console.log('File deleted');

// Create folder
Fs.mkdirSync('FOLDER');
console.log('Folder created');

// Delete folder
Fs.rmdirSync('FOLDER');
console.log('Folder deleted');

// Check if file exists
if (Fs.existsSync('Text.txt')) {
    console.log('File exists');
} else {
    console.log('File does not exist');
}
