const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/usuariosController');

router.get('/perfil', auth, ctrl.getPerfil);
router.put('/editar', auth, ctrl.updateUsuario);
router.put('/password', auth, ctrl.updatePassword);
router.delete('/eliminar', auth, ctrl.deleteCuenta);

module.exports = router;
