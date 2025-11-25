const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/partidasController');

router.post('/', auth, ctrl.registrarPartida);

module.exports = router;
