const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Ranking extends Model {}
Ranking.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  usuarioId: { type: DataTypes.INTEGER, allowNull: false },
  juegoId: { type: DataTypes.INTEGER, allowNull: false },
  mejorPuntaje: { type: DataTypes.INTEGER, allowNull: false }
}, { sequelize, modelName: 'ranking', timestamps: false });

module.exports = Ranking;
