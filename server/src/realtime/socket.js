import { createAdapter } from '@socket.io/redis-adapter';
import jwt from 'jsonwebtoken';
import { Server } from 'socket.io';
import { env } from '../config/env.js';
import { redis } from '../config/redis.js';
import { attachIo, roomFor } from './events.js';

function authenticateSocket(socket, next) {
  try {
    jwt.verify(socket.handshake.auth?.token, env.jwtAccessSecret, { algorithms: ['HS256'] });
    next();
  } catch {
    next(new Error('unauthorized'));
  }
}

function onConnection(socket) {
  socket.on('restaurant:watch', (id) => {
    if (typeof id !== 'string' || !/^[a-f\d]{24}$/i.test(id)) return;
    for (const room of socket.rooms) if (room !== socket.id) socket.leave(room);
    socket.join(roomFor(id));
  });
}

export function createRealtime(server) {
  const io = new Server(server, {
    cors: { origin: env.clientOrigins, credentials: true },
    maxHttpBufferSize: 1e4,
  });
  if (redis) {
    const subscriber = redis.duplicate();
    subscriber.on('error', (error) => console.error('Redis:', error.message));
    subscriber.connect().catch(() => {});
    io.adapter(createAdapter(redis, subscriber)); // events reach every API instance
  }
  io.use(authenticateSocket);
  io.on('connection', onConnection);
  attachIo(io);
  return io;
}
