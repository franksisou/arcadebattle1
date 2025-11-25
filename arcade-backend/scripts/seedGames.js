const { Juego, sequelize } = require('../src/models');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected');

    const existing = await Juego.count();
    if (existing > 0) {
      console.log('Games already present:', existing);
      process.exit(0);
    }

    const juegos = [
      { nombre: 'Space Shooter', descripcion: 'Dispara a las naves enemigas y sobreviven.', imagen: 'https://via.placeholder.com/400x250?text=Space+Shooter' },
      { nombre: 'Pixel Runner', descripcion: 'Corre y esquiva obstáculos en niveles retro.', imagen: 'https://via.placeholder.com/400x250?text=Pixel+Runner' },
      { nombre: 'Puzzle Mania', descripcion: 'Resuelve puzzles y completa niveles desafiantes.', imagen: 'https://via.placeholder.com/400x250?text=Puzzle+Mania' }
    ];

    for (const j of juegos) {
      await Juego.create(j);
      console.log('Created', j.nombre);
    }

    console.log('Seeding finished');
    process.exit(0);
  } catch (err) {
    console.error('Seed error', err);
    process.exit(1);
  }
})();
