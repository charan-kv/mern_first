const express = require('express');
const app = express();
const port = 3000;

// Route 1: Home Page
app.get('/', (req, res) => {
    res.send('this is a home page');
});

// Route 2: About Us
app.get('/about', (req, res) => {
    res.send('this is an about page');
});

// Route 3: Contact
app.get('/contact', (req, res) => {
    res.send('this is a contact page');
});

// Route 4: Product
app.get('/product', (req, res) => {
    res.send('this is a product page');
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});