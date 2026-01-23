const express = require('express');
const verifyToken = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const router = express.Router();

//only admin can access these routes
router.get('/admin', verifyToken, authorizeRoles('admin'), (req, res) => {
    res.status(200).json({ message: "Welcome Admin" });
});

//only manager can access these routes
router.get('/manager', verifyToken, authorizeRoles('manager', 'admin'), (req, res) => {
    res.status(200).json({ message: "Welcome Manager" });
});

//only user can access these routes
router.get('/user', verifyToken, authorizeRoles('user', 'manager', 'admin'), (req, res) => {
    res.status(200).json({ message: "Welcome User" });
});

module.exports = router;