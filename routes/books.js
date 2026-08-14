const express = require('express');

const { books } = require('../data/books.json');
const users = require('../data/user.json');

const router = express.Router();


// GET ALL BOOKS
router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        data: books
    });
});


// GET ALL ISSUED BOOKS
router.get('/issued', (req, res) => {

    const issuedBooks = books.filter((each) => each.issuedTo);

    res.status(200).json({
        success: true,
        data: issuedBooks
    });
});


// GET BOOK BY ID
router.get('/:id', (req, res) => {

    const { id } = req.params;

    const book = books.find((each) => each.id === Number(id));

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    res.status(200).json({
        success: true,
        data: book
    });
});


// ADD NEW BOOK
router.post('/', (req, res) => {

    const {
        id,
        title,
        author,
        year,
        issuedTo
    } = req.body;

    if (!id || !title || !author || !year) {
        return res.status(400).json({
            success: false,
            message: "Please provide id, title, author and year"
        });
    }

    // Check if book already exists
    const book = books.find((each) => each.id === Number(id));

    if (book) {
        return res.status(400).json({
            success: false,
            message: `Book with this ID already exists: ${id}`
        });
    }

    // If issuedTo is provided, check whether user exists
    if (issuedTo) {

        const user = users.find(
            (each) => each.id === Number(issuedTo)
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: `User not found for id: ${issuedTo}`
            });
        }
    }

    const newBook = {
        id: Number(id),
        title,
        author,
        year,
        issuedTo: issuedTo ? Number(issuedTo) : null
    };

    books.push(newBook);

    res.status(201).json({
        success: true,
        message: "Book created successfully",
        data: newBook
    });
});


// UPDATE BOOK
router.put('/:id', (req, res) => {

    const { id } = req.params;

    const {
        title,
        author,
        year,
        issuedTo
    } = req.body;

    const book = books.find(
        (each) => each.id === Number(id)
    );

    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found for id: ${id}`
        });
    }

    if (title) {
        book.title = title;
    }

    if (author) {
        book.author = author;
    }

    if (year) {
        book.year = year;
    }

    if (issuedTo !== undefined) {

        if (issuedTo !== null) {

            const user = users.find(
                (each) => each.id === Number(issuedTo)
            );

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: `User not found for id: ${issuedTo}`
                });
            }

            book.issuedTo = Number(issuedTo);

        } else {
            book.issuedTo = null;
        }
    }

    res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: book
    });
});


// DELETE BOOK
router.delete('/:id', (req, res) => {

    const { id } = req.params;

    const bookIndex = books.findIndex(
        (each) => each.id === Number(id)
    );

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Book not found for id: ${id}`
        });
    }

    const deletedBook = books.splice(bookIndex, 1);

    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: deletedBook[0]
    });
});


module.exports = router;