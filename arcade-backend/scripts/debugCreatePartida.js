(async ()=>{
  try{
    const { Partida, sequelize } = require('../src/models');
    await sequelize.authenticate();
    console.log('DB ok');
    const p = await Partida.create({ usuarioId: 1, juegoId: 1, puntaje: 42 });
    console.log('created', p.toJSON());
  }catch(e){
    console.error('ERR', e);
  }
})();
