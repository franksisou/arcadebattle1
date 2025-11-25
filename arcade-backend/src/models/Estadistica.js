const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Estadistica extends Model {}
Estadistica.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  usuarioId: { type: DataTypes.INTEGER, allowNull: false, field: 'usuario_id' },
  partidasTotales: { type: DataTypes.INTEGER, defaultValue: 0, field: 'partidas_totales' },
  juegosJugados: { type: DataTypes.INTEGER, defaultValue: 0, field: 'juegos_jugados' }
}, { sequelize, modelName: 'estadistica', timestamps: false });

module.exports = Estadistica;
