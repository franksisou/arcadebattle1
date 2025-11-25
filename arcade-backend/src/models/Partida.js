const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Partida extends Model {}
Partida.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  usuarioId: { type: DataTypes.INTEGER, allowNull: false, field: 'usuario_id' },
  juegoId: { type: DataTypes.INTEGER, allowNull: false, field: 'juego_id' },
  puntaje: { type: DataTypes.INTEGER, allowNull: false }
}, { sequelize, modelName: 'partida', timestamps: true, createdAt: 'fecha', updatedAt: false });

module.exports = Partida;
