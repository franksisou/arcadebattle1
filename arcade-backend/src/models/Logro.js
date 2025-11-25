const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Logro extends Model {}
Logro.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  descripcion: { type: DataTypes.TEXT }
}, { sequelize, modelName: 'logro', timestamps: false });

module.exports = Logro;
