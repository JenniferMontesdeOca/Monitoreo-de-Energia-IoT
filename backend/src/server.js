import http from 'http';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { env } from './config/env.js';
import { verifySocketJwt } from './config/socket.js';

const app = createApp();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: env.clientOrigin,
    credentials: true,
  },
});

io.use(verifySocketJwt);

io.on('connection', (socket) => {
  console.log(`Socket conectado: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`Socket desconectado: ${socket.id}`);
  });
});

app.set('io', io);

server.listen(env.port, () => {
  console.log(`API escuchando en http://localhost:${env.port}`);
});
