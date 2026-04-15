import { dashboardService } from '../services/dashboard.service.js';

export const dashboardController = {
  async getKpis(req, res, next) {
    try {
      const data = await dashboardService.getKpis();
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  async getStatusDistribution(req, res, next) {
    try {
      const data = await dashboardService.getStatusDistribution();
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  async getGenerationHistory(req, res, next) {
    try {
      const data = await dashboardService.getGenerationHistory(req.query.groupBy || 'day');
      res.json(data);
    } catch (error) {
      next(error);
    }
  },
};
