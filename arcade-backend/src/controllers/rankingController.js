const { Ranking, Usuario, Perfil } = require('../models');

// Ranking por juego
exports.rankingPorJuego = async (req, res) => {
  try {
    const { juegoId } = req.params;

    const top = await Ranking.findAll({
      where: { juegoId },
      include: [{
        model: Usuario,
        attributes: ['id', 'nombre'],
        include: [{ model: Perfil, attributes: ['nickname'] }]
      }],
      order: [['mejorPuntaje', 'DESC']],
      limit: 10
    });

    res.json(top);
  } catch (err) {
    res.status(500).json({ message: 'Error obteniendo ranking' });
  }
};

// Ranking global (sumatoria de mejores puntajes)
exports.rankingGlobal = async (req, res) => {
  try {
    const ranking = await Ranking.findAll({
      include: [{
        model: Usuario,
        attributes: ['id', 'nombre'],
        include: [{ model: Perfil, attributes: ['nickname'] }]
      }],
      order: [['mejorPuntaje', 'DESC']]
    });

    res.json(ranking);
  } catch (err) {
    res.status(500).json({ message: 'Error obteniendo ranking global' });
  }
};
