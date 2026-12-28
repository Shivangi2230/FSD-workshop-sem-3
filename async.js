const fs = require('fs');

// 1. Create a file
fs.writeFile('sample.txt', 'Welcome to Full Stack Development', (err) => {
    if (err) {
        console.log('Error creating file:', err);
        return;
    }

    console.log('File created successfully');

    // 2. Read the file
    fs.readFile('sample.txt', 'utf-8', (err, data) => {
        if (err) {
            console.log('Error reading file:', err);
            return;
        }

        console.log('File Content:');
        console.log(data);

        // 3. Append to the file
        fs.appendFile('sample.txt', '\nSemester', (err) => {
            if (err) {
                console.log('Error appending file:', err);
                return;
            }

            console.log('File appended successfully');

            // 4. Create another file
            fs.writeFile('deleteMe.txt', 'This file will be deleted', (err) => {
                if (err) {
                    console.log('Error creating delete file:', err);
                    return;
                }

                console.log('Delete file created successfully');

                // 5. Delete the second file
                fs.unlink('deleteMe.txt', (err) => {
                    if (err) {
                        console.log('Error deleting file:', err);
                        return;
                    }

                    console.log('File deleted successfully');
                });
            });
        });
    });
});