const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Juego extends Model {}
Juego.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  categoria: { type: DataTypes.STRING(50) }
}, { sequelize, modelName: 'juego', timestamps: true, createdAt: 'creadoEn', updatedAt: false });

module.exports = Juego;
