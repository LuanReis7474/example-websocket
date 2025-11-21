// server.js
const http = require('http');
const app = require('./app');           // seu express app
const socketInit = require('./socket/socket'); // caminho relativo correto

const port = normalizePort('3000');
app.set('port', port);

const server = http.createServer(app);

// inicializa o socket.io passando o server (chama a função exportada)
const io = socketInit(server);

// start
server.listen(port, '0.0.0.0');
server.on('error', onError);
server.on('listening', onListening);

function normalizePort(val) {
  const p = parseInt(val, 10);
  if (isNaN(p)) return val;
  if (p >= 0) return p;
  return false;
}

function onError(error) {
  if (error.syscall !== 'listen') throw error;
  const bind = typeof port === 'string' ? 'Pipe ' + port : 'Port ' + port;
  switch (error.code) {
    case 'EACCES':
      console.error(bind + ' requires elevated privileges');
      process.exit(1);
      break;
    case 'EADDRINUSE':
      console.error(bind + ' is already in use');
      process.exit(1);
      break;
    default:
      throw error;
  }
}

function onListening() {
  console.log(`Servidor rodando em http://localhost:${port}`);
}
