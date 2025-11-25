const { RateLimiterMemory } = require('rate-limiter-flexible');

const limiterSlowBruteByIP = new RateLimiterMemory({
  points: 5, // 5 intentos
  duration: 60 * 5 // en 5 minutos
});

module.exports = async (req, res, next) => {
  try {
    const ip = req.ip;
    await limiterSlowBruteByIP.consume(ip);
    next();
  } catch (err) {
    res.status(429).json({ message: 'Demasiados intentos. Intenta más tarde.' });
  }
};
