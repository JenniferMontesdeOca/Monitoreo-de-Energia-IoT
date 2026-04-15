import { prisma } from '../config/db.js';

export const metricRepository = {
  create(data) {
    return prisma.metricLog.create({
      data,
      include: {
        node: true,
      },
    });
  },

  latestByNode(nodeId, since) {
    return prisma.metricLog.findMany({
      where: {
        nodeId,
        timestamp: {
          gte: since,
        },
      },
      orderBy: {
        timestamp: 'asc',
      },
      include: {
        node: true,
      },
    });
  },

  logs(filters) {
    return prisma.metricLog.findMany({
      where: filters,
      orderBy: { timestamp: 'desc' },
      take: 200,
      include: { node: true },
    });
  },

  aggregateRaw(groupBy = 'day') {
    if (groupBy === 'month') {
      return prisma.$queryRaw`
        SELECT TO_CHAR(DATE_TRUNC('month', timestamp), 'YYYY-MM') AS label,
               ROUND(SUM(watts_generated)::numeric, 2) AS total
        FROM metrics_log
        GROUP BY 1
        ORDER BY 1 ASC;
      `;
    }

    return prisma.$queryRaw`
      SELECT TO_CHAR(DATE_TRUNC('day', timestamp), 'YYYY-MM-DD') AS label,
             ROUND(SUM(watts_generated)::numeric, 2) AS total
      FROM metrics_log
      GROUP BY 1
      ORDER BY 1 ASC;
    `;
  },

  summaryToday(start, end) {
    return prisma.metricLog.aggregate({
      where: {
        timestamp: {
          gte: start,
          lte: end,
        },
      },
      _avg: {
        wattsGenerated: true,
        voltage: true,
      },
      _count: true,
    });
  },

  countCriticalToday(start, end) {
    return prisma.metricLog.count({
      where: {
        timestamp: { gte: start, lte: end },
        criticality: 'error',
      },
    });
  },
};
