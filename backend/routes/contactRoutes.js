const express = require('express');
const {
    submitContact,
    getContacts
} = require('../controllers/contactController');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

router.route('/')
    .post(submitContact)
    .get(protect, admin, getContacts);

module.exports = router;