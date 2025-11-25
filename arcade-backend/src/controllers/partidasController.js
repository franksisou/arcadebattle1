const { Partida, Ranking, Estadistica } = require('../models');

// Registrar partida
exports.registrarPartida = async (req, res) => {
  try {
    const usuarioId = req.user.id;
    const { juegoId, puntaje } = req.body;

    console.log('registrarPartida request:', { usuarioId, juegoId, puntaje });
    // Insertar partida
    let partida;
    try {
      partida = await Partida.create({ usuarioId, juegoId, puntaje });
      console.log('Partida creada id:', partida.id);
    } catch (errCreate) {
      console.error('Error creando Partida:', errCreate);
      throw errCreate;
    }

    // Actualizar estadísticas del usuario
    let est = await Estadistica.findOne({ where: { usuarioId } });
    if (!est) {
      // si por alguna razón no existe la fila de estadísticas, la creamos
      est = await Estadistica.create({ usuarioId, partidasTotales: 0, juegosJugados: 0 });
    }
    est.partidasTotales = (est.partidasTotales || 0) + 1;

    // Contar si es la primera vez jugando este juego
    const partidasPrevias = await Partida.count({
      where: { usuarioId, juegoId }
    });

    if (partidasPrevias === 1) {
      est.juegosJugados += 1;
    }

    await est.save();
    console.log('Estadistica updated:', { usuarioId, partidasTotales: est.partidasTotales, juegosJugados: est.juegosJugados });

    // Actualizar ranking
    const ranking = await Ranking.findOne({
      where: { usuarioId, juegoId }
    });

    if (!ranking) {
      await Ranking.create({
        usuarioId,
        juegoId,
        mejorPuntaje: puntaje
      });
    } else {
      if (puntaje > ranking.mejorPuntaje) {
        ranking.mejorPuntaje = puntaje;
        await ranking.save();
      }
    }

    res.json({ message: 'Partida registrada', partida });
  } catch (err) {
    console.error('Error registrarPartida:', err);
    // Production-safe error response
    res.status(500).json({ message: 'Error registrando partida' });
  }
};
