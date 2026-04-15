import { metricService } from '../services/metric.service.js';

export const metricController = {
  async create(req, res, next) {
    try {
      const metric = await metricService.createMetric(req.body);
      const io = req.app.get('io');

      io.emit('new-metric', metric);
      if (metric.criticality === 'error') {
        io.emit('critical-alert', {
          id: metric.id,
          nodeId: metric.nodeId,
          nodeName: metric.node.name,
          location: metric.node.location,
          message: metric.message,
          voltage: Number(metric.voltage),
          wattsGenerated: Number(metric.wattsGenerated),
          timestamp: metric.timestamp,
        });
      }

      res.status(201).json(metric);
    } catch (error) {
      next(error);
    }
  },

  async getRealtimeByNode(req, res, next) {
    try {
      const data = await metricService.getRealtimeByNode(req.params.nodeId);
      res.json(data);
    } catch (error) {
      next(error);
    }
  },

  async getLogs(req, res, next) {
    try {
      const data = await metricService.getLogs(req.query);
      res.json(data);
    } catch (error) {
      next(error);
    }
  },
};
