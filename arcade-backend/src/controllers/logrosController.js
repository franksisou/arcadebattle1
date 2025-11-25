const { Logro, UsuarioLogro } = require('../models');

// Listar logros
exports.listarLogros = async (req, res) => {
  try {
    const logros = await Logro.findAll();
    res.json(logros);
  } catch (err) {
    res.status(500).json({ message: 'Error obteniendo logros' });
  }
};

// Asignar logro a usuario
exports.asignarLogro = async (req, res) => {
  try {
    const usuarioId = req.user.id;
    const { logroId } = req.body;

    const existe = await UsuarioLogro.findOne({
      where: { usuarioId, logroId }
    });

    if (existe) {
      return res.json({ message: 'Ya tienes este logro' });
    }

    await UsuarioLogro.create({
      usuarioId,
      logroId
    });

    res.json({ message: 'Logro asignado' });
  } catch (err) {
    res.status(500).json({ message: 'Error asignando logro' });
  }
};
