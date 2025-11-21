// server side
const { Server } = require('socket.io');

module.exports = function initSocket(server) {
  // cria a instância do io ligada ao server HTTP passado
  const io = new Server(server, {
    cors: { origin: '*' } // ajuste em produção
  });

  // tudo que usa `io` deve estar abaixo, dentro desta função
  io.on('connection', (socket) => {
    console.log('Novo cliente conectado:', socket.id);

    socket.emit('server:welcome', { msg: 'Bem-vindo', id: socket.id });

    socket.on('chat:msg', (msg) => {
        io.emit('chat:msg',{from: socket.id, msg, at: `${new Date().getHours()}:${new Date().getMinutes()}`})
    })

    socket.on('disconnect', (reason) => {
      console.log('Cliente desconectado:', socket.id, 'motivo:', reason);
    });
  });

  return io;
};
