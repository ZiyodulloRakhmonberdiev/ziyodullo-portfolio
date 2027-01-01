const http = require('http');
const fs = require('fs');
const path = require('path');
const requestedPort = Number(process.env.PORT || 4173);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp'};

const server = http.createServer((req, res) => {
  const safe = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(__dirname, safe === '/' ? 'index.html' : safe);
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, {'Content-Type': types[path.extname(file)] || 'application/octet-stream'});
    res.end(data);
  });
});

function start(port) {
  server.once('error', (error) => {
    if (error.code === 'EADDRINUSE' && port < requestedPort + 10) {
      console.log(`Port ${port} band. Keyingi port sinab ko‘rilmoqda...`);
      start(port + 1);
    } else {
      throw error;
    }
  });
  server.listen(port, () => console.log(`Portfolio running at http://127.0.0.1:${port}`));
}

start(requestedPort);
