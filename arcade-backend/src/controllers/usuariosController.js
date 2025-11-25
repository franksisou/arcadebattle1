const { Usuario, Perfil, Configuracion, Estadistica } = require('../models');
const bcrypt = require('bcrypt');

// Obtener perfil completo
exports.getPerfil = async (req, res) => {
  try {
    const usuarioId = req.user.id;

    const usuario = await Usuario.findByPk(usuarioId, {
      attributes: ['id', 'email', 'nombre', 'avatar', 'pais'],
      include: [
        { model: Perfil },
        { model: Configuracion },
        { model: Estadistica }
      ]
    });

    res.json(usuario);
  } catch (err) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

// Editar datos del usuario
exports.updateUsuario = async (req, res) => {
  try {
    const usuarioId = req.user.id;
    const { nombre, avatar, pais } = req.body;

    await Usuario.update(
      { nombre, avatar, pais },
      { where: { id: usuarioId } }
    );

    res.json({ message: 'Datos actualizados correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

// Cambiar contraseña
exports.updatePassword = async (req, res) => {
  try {
    const usuarioId = req.user.id;
    const { actual, nueva } = req.body;

    const usuario = await Usuario.findByPk(usuarioId);
    const match = await bcrypt.compare(actual, usuario.password);

    if (!match) {
      return res.status(400).json({ message: 'Contraseña actual incorrecta' });
    }

    const nuevaHash = await bcrypt.hash(nueva, 10);

    await Usuario.update(
      { password: nuevaHash },
      { where: { id: usuarioId } }
    );

    res.json({ message: 'Contraseña actualizada' });
  } catch (err) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

// Eliminar cuenta
exports.deleteCuenta = async (req, res) => {
  try {
    const usuarioId = req.user.id;
    await Usuario.destroy({ where: { id: usuarioId } });

    res.json({ message: 'Cuenta eliminada correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};
