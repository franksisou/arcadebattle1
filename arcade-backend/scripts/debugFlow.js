(async ()=>{
  try{
    const { sequelize, Partida, Estadistica, Ranking } = require('../src/models');
    sequelize.options.logging = console.log;
    await sequelize.authenticate();
    console.log('DB ok');

    const usuarioId = 1; const juegoId = 1; const puntaje = 50;
    const partida = await Partida.create({ usuarioId, juegoId, puntaje });
    console.log('created partida', partida.toJSON());

    let est = await Estadistica.findOne({ where: { usuarioId } });
    console.log('est found', est && est.toJSON());
    if (!est) est = await Estadistica.create({ usuarioId, partidasTotales: 0, juegosJugados: 0 });
    est.partidasTotales = (est.partidasTotales || 0) + 1;

    const partidasPrevias = await Partida.count({ where: { usuarioId, juegoId } });
    console.log('partidasPrevias', partidasPrevias);

    if (partidasPrevias === 1) est.juegosJugados += 1;
    await est.save();

    const ranking = await Ranking.findOne({ where: { usuarioId, juegoId } });
    console.log('ranking', ranking && ranking.toJSON());
  }catch(e){
    console.error('ERROR', e);
  }
})();
