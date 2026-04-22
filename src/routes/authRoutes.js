const express = require('express');
const { userRegister, userLogin } = require('../controllers/userControllers');

const router = express.Router();


router.post('/register', userRegister)
router.get('/login', userLogin)


module.exports = router;