import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { checkJwt } from './config/auth0.js';
import nodeRoutes from './routes/node.routes.js';
import metricRoutes from './routes/metric.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { env } from './config/env.js';

export function createApp() {
  const app = express();

  app.use(cors({ origin: env.clientOrigin, credentials: true }));
  app.use(express.json());
  app.use(morgan('dev'));

  app.get('/health', (req, res) => {
    res.json({ ok: true, service: 'iot-energy-monitor-api' });
  });

  app.use('/api/nodes', checkJwt, nodeRoutes);
  app.use('/api/metrics', checkJwt, metricRoutes);
  app.use('/api/dashboard', checkJwt, dashboardRoutes);

  app.use(errorHandler);

  return app;
}
