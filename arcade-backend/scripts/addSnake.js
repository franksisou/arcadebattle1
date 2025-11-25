const { Juego, sequelize } = require('../src/models');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected');

    // Ensure 'creadoEn' column exists (nullable) so older tables don't block inserts
    try {
      await sequelize.query("ALTER TABLE `juegos` ADD COLUMN `creadoEn` DATETIME NULL;");
      console.log('Added column creadoEn to juegos');
    } catch (err) {
      // ignore if column already exists or DB doesn't allow altering
      console.log('creadoEn column exists or cannot be added (ignored)');
    }

    const exists = await Juego.findOne({ where: { nombre: 'Snake Classic' } });
    if (exists) {
      console.log('Snake already exists with id', exists.id);
      process.exit(0);
    }

    const snake = await Juego.create({
      nombre: 'Snake Classic',
      descripcion: 'El clásico Snake: come manzanas, crece y evita chocar.',
      categoria: 'arcade',
      imagen: 'https://via.placeholder.com/400x250?text=Snake+Classic'
    });

    console.log('Created Snake with id', snake.id);
    process.exit(0);
  } catch (err) {
    console.error('Error creating Snake', err);
    process.exit(1);
  }
})();
