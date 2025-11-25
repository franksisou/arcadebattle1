const { Juego, sequelize } = require('../src/models');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected');

    // Ensure 'creadoEn' column exists (nullable)
    try {
      await sequelize.query("ALTER TABLE `juegos` ADD COLUMN `creadoEn` DATETIME NULL;");
      console.log('Added column creadoEn to juegos');
    } catch (err) {
      console.log('creadoEn column exists or cannot be added (ignored)');
    }

    const exists = await Juego.findOne({ where: { nombre: 'Tetris Classic' } });
    if (exists) {
      console.log('Tetris already exists with id', exists.id);
      process.exit(0);
    }

    const tetris = await Juego.create({
      nombre: 'Tetris Classic',
      descripcion: 'Tetris: encaja tetrominós, completa líneas y suma puntos.',
      categoria: 'arcade',
      imagen: 'https://via.placeholder.com/400x250?text=Tetris+Classic'
    });

    console.log('Created Tetris with id', tetris.id);
    process.exit(0);
  } catch (err) {
    console.error('Error creating Tetris', err);
    process.exit(1);
  }
})();
