// Simple script to test register + login against local backend
const http = require('http');

async function post(path, payload){
  return new Promise((resolve, reject)=>{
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

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (c) => body += c);
      res.on('end', () => {
        resolve({ status: res.statusCode, body: body });
      });
    });

    req.on('error', (e) => reject(e));
    req.write(data);
    req.end();
  });
}

(async ()=>{
  try{
    const ts = Date.now();
    const email = `testuser.${ts}@example.com`;
    const nickname = `tester${ts}`;
    console.log('Registering', email, nickname);
    const reg = await post('/api/auth/register', { email, password: 'password123', nombre: 'Test User', nickname, pais: 'ES' });
    console.log('REGISTER STATUS', reg.status);
    console.log('REGISTER BODY', reg.body);

    console.log('Attempting login...');
    const login = await post('/api/auth/login', { email, password: 'password123' });
    console.log('LOGIN STATUS', login.status);
    console.log('LOGIN BODY', login.body);
  }catch(err){
    console.error('ERROR', err);
  }
})();
