const { Usuario, Perfil, Configuracion, Estadistica } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const transporter = require('../config/mail');
require('dotenv').config();
const crypto = require('crypto');

// Registro
exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password, nombre, nickname, pais } = req.body;
  try {
    const exists = await Usuario.findOne({ where: { email }});
    if (exists) return res.status(400).json({ message: 'Email ya registrado' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await Usuario.create({ email, password: hashed, nombre, pais });

    // perfil por defecto
    await Perfil.create({ usuarioId: user.id, nickname: nickname || `user${user.id}` });
    await Configuracion.create({ usuarioId: user.id });
    await Estadistica.create({ usuarioId: user.id });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    res.json({ token, user: { id: user.id, email: user.email, nombre: user.nombre }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

// Login
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await Usuario.findOne({ where: { email }});
    if (!user) return res.status(400).json({ message: 'Credenciales inválidas' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: 'Credenciales inválidas' });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    res.json({ token, user: { id: user.id, email: user.email, nombre: user.nombre }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

// Recuperar contraseña (envía link temporal)
exports.recover = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await Usuario.findOne({ where: { email }});
    if (!user) return res.status(200).json({ message: 'Si el email existe, recibirás instrucciones' });

    const token = crypto.randomBytes(32).toString('hex');
    const resetLink = `https://tu-frontend/reset-password?token=${token}&id=${user.id}`;

    // Aquí deberías guardar token + expiración en tabla de tokens o cache (ej: Redis).
    // Para simplificar, enviamos link (implementa almacenamiento en producción).
    await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: user.email,
      subject: 'Recuperación de contraseña - Arcade Battle',
      text: `Cambia tu contraseña en: ${resetLink}`
    });

    res.json({ message: 'Si el email existe, recibirás instrucciones' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};
