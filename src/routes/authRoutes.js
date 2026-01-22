const express = require('express');
const router = express.Router();
const { login, register } = require('../controllers/authControllers');

// Define your authentication routes here
router.post('/login',login );
router.post('/register', register);

module.exports = router;    
