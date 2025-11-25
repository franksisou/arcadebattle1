const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class UsuarioLogro extends Model {}
UsuarioLogro.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  usuarioId: { type: DataTypes.INTEGER, allowNull: false },
  logroId: { type: DataTypes.INTEGER, allowNull: false }
}, { sequelize, modelName: 'usuario_logro', timestamps: true, createdAt: 'fechaObtenido', updatedAt: false });

module.exports = UsuarioLogro;
