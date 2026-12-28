const fs = require("fs").promises;

async function writeFile() {
    try {
        await fs.writeFile('shivangi.txt', 'Hello my name is shivangi', 'utf-8');
        console.log('File written successfully');
    } catch (error) {
        console.log("Error:", error);
    }
}

writeFile();

async function readFile() {
    try {
        const data = await fs.readFile('shivangi.txt', 'utf-8');
        console.log("File content:", data);
    } catch (error) {
        console.error("Error:", error);
    }
}
readFile(); 
async function appendFile() {
    try{
        await fs.appendFile("shivangi.txt","\n Welcome to FSD training");
        console.log("Data appended successfully");
    } catch (error) {
        console.error("Error:", error);
    }
}
appendFile();
//rename
async function renameFile() {
    try {
        await fs.rename("shivangi.txt", "shreya1.txt");
        console.log("File renamed successfully");
    } catch (error) {
        console.log("Error:", error);
    }
}

renameFile();

  