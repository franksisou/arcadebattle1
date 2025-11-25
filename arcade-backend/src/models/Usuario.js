const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Usuario extends Model {}
Usuario.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  email: { type: DataTypes.STRING(100), unique: true, allowNull: false },
  password: { type: DataTypes.STRING(255), allowNull: false },
  nombre: { type: DataTypes.STRING(100) },
  avatar: { type: DataTypes.STRING(255) },
  pais: { type: DataTypes.STRING(50) }
}, { sequelize, modelName: 'usuario', timestamps: true, createdAt: 'fecha_registro', updatedAt: false });

module.exports = Usuario;
