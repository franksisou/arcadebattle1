const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { sequelize } = require('./models');

const authRoutes = require('./routes/auth');
const usuariosRoutes = require('./routes/usuarios');
const juegosRoutes = require('./routes/juegos');
const partidasRoutes = require('./routes/partidas');
const rankingRoutes = require('./routes/ranking');
const logrosRoutes = require('./routes/logros');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/juegos', juegosRoutes);
app.use('/api/partidas', partidasRoutes);
app.use('/api/ranking', rankingRoutes);
app.use('/api/logros', logrosRoutes);

app.get('/', (req, res) => res.json({ ok: true }));

// Sync DB
(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB ok');
    // En desarrollo: sync({ alter: true }) para actualizar tablas si cambias modelos
    await sequelize.sync();
    console.log('Modelos sincronizados');
  } catch (err) {
    console.error('Error DB', err);
  }
})();

module.exports = app;
