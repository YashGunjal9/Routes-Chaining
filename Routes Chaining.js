const express = require('express');

//! Initialize the Express application
const app = express();

// // Routes for books

// //! Get all books
// app.get('/books', (req, res) => {
//     res.send('Get all books');
// });

// //! Post a new books
// app.post('/books', (req, res) => {
//     res.send('Post a new books');
// });

// //! Delete all books
// app.delete('/books', (req, res) => {
//     res.send('Delete all books');
// });

//--- ROUTE CHAINING ---

app.route('/books/').get((req, res) => {
    res.send('Get all books');
}).post((req, res) => {
    res.send('Post a new books');
}).delete((req, res) => {
    res.send('Delete all books');
});

//! Get a single book
app.get('/books/:id', (req, res) => {
    res.send("Get a single book");
});

//! Update a books
app.put('/books/:id', (req, res) => {
    res.send('PUT: Update a books');
});

//! Delete a books
app.delete('/books/:id', (req, res) => {
    res.send('DELETE: Delete a books');
});

//! Routes for /books/:id
app.route('/books/:id').get((req, res) => {
    res.send(`Get a single book-${req.params.id}`);
}).put((req, res) => { 
    res.send('PUT: Update a books', req.params.id);
}).delete((req, res) => {
    res.send('DELETE: Delete a books', req.params.id);
});
//! Start the server

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
