const http = require('http');

async function post(path, payload, token) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(payload);
    const options = {
      hostname: 'localhost',
      port: 4000,
      path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    };
    if (token) options.headers.Authorization = `Bearer ${token}`;

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (c) => body += c);
      res.on('end', () => resolve({ status: res.statusCode, body }));
    });

    req.on('error', (e) => reject(e));
    req.write(data);
    req.end();
  });
}

(async () => {
  try {
    // 1) register
    const ts = Date.now();
    const email = `tetris.test.${ts}@example.com`;
    const nickname = `tetris${ts}`;
    console.log('Registering', email);
    const reg = await post('/api/auth/register', { email, password: 'password123', nombre: 'TTester', nickname, pais: 'ES' });
    console.log('REG', reg.status);

    // 2) login
    const login = await post('/api/auth/login', { email, password: 'password123' });
    console.log('LOGIN', login.status, login.body);
    const token = JSON.parse(login.body).token;
    if (!token) throw new Error('No token received');

    // 3) get juegos to find tetris id
    const juegos = await new Promise((res, rej) => {
      http.get({ hostname: 'localhost', port: 4000, path: '/api/juegos' }, (r) => {
        let b = '';
        r.on('data', (c) => b += c);
        r.on('end', () => res({ status: r.statusCode, body: b }));
      }).on('error', rej);
    });
    const juegosList = JSON.parse(juegos.body);
    const tetris = juegosList.find(j => j.nombre && j.nombre.toLowerCase().includes('tetris')) || juegosList[0];
    console.log('Using juego:', tetris && tetris.nombre, tetris && tetris.id);

    // 4) post partida for Tetris
    const partida = await post('/api/partidas', { juegoId: tetris.id, puntaje: 456 }, token);
    console.log('PARTIDA', partida.status, partida.body);
  } catch (err) {
    console.error('ERROR', err);
  }
})();
