import { metricRepository } from '../repositories/metric.repository.js';
import { nodeRepository } from '../repositories/node.repository.js';
import { resolveCriticality, resolveNodeStatus } from '../utils/criticality.js';
import { getDateRange } from '../utils/dateRanges.js';

export const metricService = {
  async createMetric(payload) {
    const node = await nodeRepository.findById(payload.nodeId);
    if (!node) {
      const error = new Error('El nodo indicado no existe');
      error.status = 404;
      throw error;
    }

    const criticality = payload.criticality || resolveCriticality(payload.statusCode, payload.voltage);
    const nodeStatus = resolveNodeStatus(criticality);

    const metric = await metricRepository.create({
      timestamp: payload.timestamp ? new Date(payload.timestamp) : new Date(),
      nodeId: payload.nodeId,
      wattsGenerated: payload.wattsGenerated,
      voltage: payload.voltage,
      statusCode: payload.statusCode,
      criticality,
      message: payload.message,
    });

    await nodeRepository.updateStatus(payload.nodeId, nodeStatus);

    return {
      ...metric,
      criticality,
      nodeStatus,
    };
  },

  async getRealtimeByNode(nodeId) {
    const since = new Date(Date.now() - 5 * 60 * 1000);
    return metricRepository.latestByNode(nodeId, since);
  },

  async getLogs({ dateRange = 'today', criticality, search }) {
    const { start, end } = getDateRange(dateRange);

    const filters = {
      timestamp: { gte: start, lte: end },
      ...(criticality ? { criticality } : {}),
      ...(search
        ? {
            OR: [
              { node: { id: { contains: search } } },
              { node: { name: { contains: search, mode: 'insensitive' } } },
              { node: { location: { contains: search, mode: 'insensitive' } } },
              { message: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    return metricRepository.logs(filters);
  },
};
