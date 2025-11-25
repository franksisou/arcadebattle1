const { Juego } = require('../models');

// Crear juego
exports.crearJuego = async (req, res) => {
  try {
    const { nombre, descripcion, categoria } = req.body;

    const juego = await Juego.create({ nombre, descripcion, categoria });
    res.json(juego);
  } catch (err) {
    res.status(500).json({ message: 'Error creando juego' });
  }
};

// Listar juegos
exports.listarJuegos = async (req, res) => {
  try {
    const juegos = await Juego.findAll();
    res.json(juegos);
  } catch (err) {
    res.status(500).json({ message: 'Error listando juegos' });
  }
};

// Obtener juego por ID
exports.obtenerJuego = async (req, res) => {
  try {
    const juego = await Juego.findByPk(req.params.id);
    res.json(juego);
  } catch (err) {
    res.status(500).json({ message: 'Error obteniendo juego' });
  }
};

// Buscar por categoría
exports.buscarCategoria = async (req, res) => {
  try {
    const { categoria } = req.params;

    const juegos = await Juego.findAll({ where: { categoria } });
    res.json(juegos);
  } catch (err) {
    res.status(500).json({ message: 'Error buscando categoría' });
  }
};

// Editar juego
exports.editarJuego = async (req, res) => {
  try {
    const { nombre, descripcion, categoria } = req.body;

    await Juego.update(
      { nombre, descripcion, categoria },
      { where: { id: req.params.id } }
    );

    res.json({ message: 'Juego actualizado' });
  } catch (err) {
    res.status(500).json({ message: 'Error editando juego' });
  }
};

// Eliminar juego
exports.eliminarJuego = async (req, res) => {
  try {
    await Juego.destroy({ where: { id: req.params.id } });

    res.json({ message: 'Juego eliminado' });
  } catch (err) {
    res.status(500).json({ message: 'Error eliminando juego' });
  }
};
