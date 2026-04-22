const express = require('express');
const tokenVerify = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');

const router = express.Router();

router.get('/admin', tokenVerify, authorizeRoles("admin"), (req, res) => {
    res.status(200).json({
        message : 'Welcome Admin'
    })
})

router.get('/manager', tokenVerify, authorizeRoles("admin", "manager"), (req, res) => {
    res.status(200).json({
        message : 'Welcome Manager'
    })
})

router.get('/role', tokenVerify, authorizeRoles("admin","manager","role"), (req, res) => {
    res.status(200).json({
        message : 'Welcome Role'
    })
})

module.exports = router;