import { createRemoteJWKSet, jwtVerify } from 'jose';
import { env } from './env.js';

const jwks = env.auth0Domain
  ? createRemoteJWKSet(new URL(`https://${env.auth0Domain}/.well-known/jwks.json`))
  : null;

export async function verifySocketJwt(socket, next) {
  try {
    if (!env.socketAuthEnabled) {
      socket.user = { sub: 'dev-user' };
      return next();
    }

    const raw = socket.handshake.auth?.token || socket.handshake.headers?.authorization;
    const token = raw?.startsWith('Bearer ') ? raw.slice(7) : raw;

    if (!token) {
      return next(new Error('Token no proporcionado en handshake'));
    }

    const { payload } = await jwtVerify(token, jwks, {
      issuer: env.auth0IssuerBaseUrl,
      audience: env.auth0Audience,
    });

    socket.user = payload;
    next();
  } catch (error) {
    next(new Error('Token inválido en socket'));
  }
}
