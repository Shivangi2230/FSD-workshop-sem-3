const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Home Route
app.get('/', (req, res) => {
    fs.readFile('home.html', 'utf8', (err, data) => {
        if (err) {
            return res.send('Home file not found');
        }
        res.send(data);
    });
});

// About Route
app.get('/about', (req, res) => {
    fs.readFile('about.html', 'utf8', (err, data) => {
        if (err) {
            return res.send('About file not found');
        }
        res.send(data);
    });
});

// Contact Route
app.get('/contact', (req, res) => {
    fs.readFile('contact.html', 'utf8', (err, data) => {
        if (err) {
            return res.send('Contact file not found');
        }
        res.send(data);
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});