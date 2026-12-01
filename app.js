const express = require('express');
const app = express();
const books = [
  { id: 1, title: 'Code', author: 'Ziad', year: 2008, available: true },
  { id: 2, title: ' Programmer', author: 'Ahmed', year: 2007, available: true }
];
app.get('/', (req, res) => {
    res.send('Welcome to the Home Page');
});

app.get('/books', (req, res) => {
    res.send(books);
});

app.get('/books/:id', (req, res) => {
    let foundBook;
    for (let i = 0; i < books.length; i++) {
        if (books[i].id == req.params.id) {
            foundBook = books[i];
        }
    }
    if (!foundBook) {
        return res.status(404).send('Book not found');
    }
    res.send(foundBook);
});

app.post('/books', (req, res) => {
    const newBook = req.body;
    if (!newBook.title || !newBook.author) {
        return res.status(400).send('title and author are required');
    }
    newBook.id = nextId++;
    newBook.available = true;
    books.push(newBook);
    res.status(201).send(newBook);
});

app.delete('/books/:id', (req, res) => {
    let foundIndex = -1;
    for (let i = 0; i < books.length; i++) {
        if (books[i].id == req.params.id) {
            foundIndex = i;
        }
    }
    if (foundIndex === -1) {
        return res.status(404).send('Book not found');
    }
    books.splice(foundIndex, 1);
    res.status(200).send('Book deleted');
});

app.listen(5000, () => { console.log('Server is listening on port 5000') });
