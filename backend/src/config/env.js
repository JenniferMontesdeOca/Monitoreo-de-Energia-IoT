import dotenv from 'dotenv';

dotenv.config();

const authEnabled = (process.env.AUTH_ENABLED || 'false').toLowerCase() === 'true';
const socketAuthEnabled = (process.env.SOCKET_AUTH_ENABLED || String(authEnabled)).toLowerCase() === 'true';

export const env = {
  port: Number(process.env.PORT || 5000),
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  authEnabled,
  socketAuthEnabled,
  auth0Domain: process.env.AUTH0_DOMAIN || '',
  auth0Audience: process.env.AUTH0_AUDIENCE || '',
  auth0IssuerBaseUrl: process.env.AUTH0_ISSUER_BASE_URL || `https://${process.env.AUTH0_DOMAIN || ''}/`,
  auth0Algorithms: (process.env.AUTH0_ALGORITHMS || 'RS256').split(','),
  databaseUrl: process.env.DATABASE_URL || '',
  simulatorToken: process.env.SIMULATOR_TOKEN || '',
};
