const express = require('express');

const users = require('../data/user.json');

const router = express.Router();


// ==========================================
// ALL USERS
// ==========================================

router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        data: users
    });
});


// ==========================================
// USER SUBSCRIPTION DETAILS
// ==========================================

router.get('/subscription/details/:id', (req, res) => {

    const { id } = req.params;

    const user = users.find((each) => each.id === Number(id));

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    res.status(200).json({
        success: true,
        data: {
            id: user.id,
            name: user.name,
            email: user.email,
            subscriptionType: user.subscriptionType,
            subscriptionDate: user.subscriptionDate
        }
    });
});


// ==========================================
// ALL USERS FINE DETAILS
// ==========================================

router.get('/fines', (req, res) => {

    const today = new Date();

    const finePerDay = 10;

    const fineDetails = users.map((user) => {

        const returnDate = new Date(user.returnDate);

        let lateDays = 0;
        let fine = 0;

        if (today > returnDate) {

            const difference = today - returnDate;

            lateDays = Math.floor(
                difference / (1000 * 60 * 60 * 24)
            );

            fine = lateDays * finePerDay;
        }

        return {
            id: user.id,
            name: user.name,
            issuedBooks: user.issuedBooks,
            returnDate: user.returnDate,
            lateDays: lateDays,
            finePerDay: finePerDay,
            totalFine: fine
        };
    });

    res.status(200).json({
        success: true,
        data: fineDetails
    });
});


// ==========================================
// FINE DETAILS OF SPECIFIC USER
// ==========================================

router.get('/fine/:id', (req, res) => {

    const { id } = req.params;

    const user = users.find((each) => each.id === Number(id));

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    const today = new Date();

    const returnDate = new Date(user.returnDate);

    const finePerDay = 10;

    let lateDays = 0;
    let fine = 0;

    if (today > returnDate) {

        const difference = today - returnDate;

        lateDays = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        fine = lateDays * finePerDay;
    }

    res.status(200).json({
        success: true,
        data: {
            id: user.id,
            name: user.name,
            email: user.email,
            issuedBooks: user.issuedBooks,
            returnDate: user.returnDate,
            lateDays: lateDays,
            finePerDay: finePerDay,
            totalFine: fine
        }
    });
});


// ==========================================
// USER BY ID
// ==========================================

router.get('/:id', (req, res) => {

    const { id } = req.params;

    const user = users.find((each) => each.id === Number(id));

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    res.status(200).json({
        success: true,
        data: user
    });
});


module.exports = router;