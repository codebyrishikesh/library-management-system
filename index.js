const express = require('express');

const usersRouter = require('./routes/users');
const booksRouter = require('./routes/books');

const app = express();

const PORT = 8081;

app.use(express.json());


// HOME PAGE
app.get('/', (req, res) => {
    res.status(200).json({
        message: "Home Page :-)"
    });
});


// USER ROUTES
app.use('/users', usersRouter);


// BOOK ROUTES
app.use('/books', booksRouter);


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});