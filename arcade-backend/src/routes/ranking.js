const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/rankingController');

router.get('/juego/:juegoId', ctrl.rankingPorJuego);
router.get('/global', ctrl.rankingGlobal);

module.exports = router;
