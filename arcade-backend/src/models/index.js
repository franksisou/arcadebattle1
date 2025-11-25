const sequelize = require('../config/db');
const Usuario = require('./Usuario');
const Perfil = require('./Perfil');
const Configuracion = require('./Configuracion');
const Juego = require('./Juego');
const Partida = require('./Partida');
const Ranking = require('./Ranking');
const Logro = require('./Logro');
const UsuarioLogro = require('./UsuarioLogro');
const Estadistica = require('./Estadistica');

// Define associations
Usuario.hasOne(Perfil, { foreignKey: 'usuarioId', onDelete: 'CASCADE' });
Perfil.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Usuario.hasOne(Configuracion, { foreignKey: 'usuarioId', onDelete: 'CASCADE' });
Configuracion.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Usuario.hasMany(Partida, { foreignKey: 'usuarioId', onDelete: 'CASCADE' });
Partida.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Juego.hasMany(Partida, { foreignKey: 'juegoId', onDelete: 'CASCADE' });
Partida.belongsTo(Juego, { foreignKey: 'juegoId' });

Usuario.hasMany(Ranking, { foreignKey: 'usuarioId', onDelete: 'CASCADE' });
Ranking.belongsTo(Usuario, { foreignKey: 'usuarioId' });
Juego.hasMany(Ranking, { foreignKey: 'juegoId', onDelete: 'CASCADE' });
Ranking.belongsTo(Juego, { foreignKey: 'juegoId' });

Usuario.belongsToMany(Logro, { through: UsuarioLogro, foreignKey: 'usuarioId' });
Logro.belongsToMany(Usuario, { through: UsuarioLogro, foreignKey: 'logroId' });

Usuario.hasOne(Estadistica, { foreignKey: 'usuarioId', onDelete: 'CASCADE' });
Estadistica.belongsTo(Usuario, { foreignKey: 'usuarioId' });

module.exports = {
  sequelize,
  Usuario,
  Perfil,
  Configuracion,
  Juego,
  Partida,
  Ranking,
  Logro,
  UsuarioLogro,
  Estadistica
};
