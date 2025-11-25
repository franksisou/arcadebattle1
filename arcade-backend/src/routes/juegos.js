const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/juegosController');

router.post('/', auth, ctrl.crearJuego);
router.get('/', ctrl.listarJuegos);
router.get('/:id', ctrl.obtenerJuego);
router.get('/categoria/:categoria', ctrl.buscarCategoria);
router.put('/:id', auth, ctrl.editarJuego);
router.delete('/:id', auth, ctrl.eliminarJuego);

module.exports = router;
