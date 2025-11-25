const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const rateLimit = require('../middleware/rateLimit');

router.post('/register', [
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
], authController.register);

router.post('/login', rateLimit, authController.login);

router.post('/recover', authController.recover);

module.exports = router;
