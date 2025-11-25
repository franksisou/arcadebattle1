const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/logrosController');

router.get('/', ctrl.listarLogros);
router.post('/asignar', auth, ctrl.asignarLogro);

module.exports = router;
