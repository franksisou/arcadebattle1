const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Configuracion extends Model {}
Configuracion.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  usuarioId: { type: DataTypes.INTEGER, allowNull: false },
  tema: { type: DataTypes.ENUM('claro','oscuro'), defaultValue: 'claro' },
  musica: { type: DataTypes.BOOLEAN, defaultValue: true },
  compartirRanking: { type: DataTypes.BOOLEAN, defaultValue: true }
}, { sequelize, modelName: 'configuracion', timestamps: false });

module.exports = Configuracion;
