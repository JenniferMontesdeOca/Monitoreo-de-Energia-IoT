import { metricRepository } from '../repositories/metric.repository.js';
import { nodeRepository } from '../repositories/node.repository.js';
import { getDateRange } from '../utils/dateRanges.js';

export const dashboardService = {
  async getKpis() {
    const { start, end } = getDateRange('today');
    const summary = await metricRepository.summaryToday(start, end);
    const nodeStatus = await nodeRepository.countByStatus();
    const criticalCount = await metricRepository.countCriticalToday(start, end);

    const onlineNodes = nodeStatus.find((item) => item.status === 'online')?._count.status || 0;

    return {
      avgWattsToday: Number(summary._avg.wattsGenerated || 0),
      avgVoltageToday: Number(summary._avg.voltage || 0),
      totalMetricsToday: summary._count || 0,
      onlineNodes,
      criticalAlertsToday: criticalCount,
    };
  },

  async getStatusDistribution() {
    const grouped = await nodeRepository.countByStatus();
    return grouped.map((item) => ({
      name: item.status,
      value: item._count.status,
    }));
  },

  async getGenerationHistory(groupBy = 'day') {
    return metricRepository.aggregateRaw(groupBy);
  },
};
