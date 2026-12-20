const express = require('express');

//! Initialize the Express application
const app = express();

//---ROUTES HERE---
//!  Home Route

app.get('/', (req, res) => { 
    res.send('Welcome to the Home Page!');
});

//! Products Route

app.get('/products', (req, res) => { 
    res.send('Welcome to the Products Page!');
});


//! Products/10
app.get('/products/10', (req, res) => {
    res.send('Your requested product with ID = 10');
});


//! Query String Route
app.get('/products/search', (req, res) => {
    console.log(req.query); // { category: 'shoes', color: 'black' }
    res.send("Query string demo");
});


//! Start the server

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});


// Product/search?category=shoes&color=black