import { auth } from 'express-oauth2-jwt-bearer';
import { env } from './env.js';

const realJwtCheck = auth({
  audience: env.auth0Audience,
  issuerBaseURL: env.auth0IssuerBaseUrl,
  tokenSigningAlg: env.auth0Algorithms[0] || 'RS256',
});

export function checkJwt(req, res, next) {
  if (!env.authEnabled) {
    req.auth = { sub: 'dev-user', permissions: ['read:all', 'write:all'] };
    return next();
  }

  return realJwtCheck(req, res, next);
}
