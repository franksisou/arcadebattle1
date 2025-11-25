const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Perfil extends Model {}
Perfil.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  usuarioId: { type: DataTypes.INTEGER, allowNull: false },
  nickname: { type: DataTypes.STRING(50), unique: true, allowNull: false },
  nivel: { type: DataTypes.INTEGER, defaultValue: 1 }
}, { sequelize, modelName: 'perfil', timestamps: false });

module.exports = Perfil;
