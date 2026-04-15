import { prisma } from '../config/db.js';

export const nodeRepository = {
  findAll() {
    return prisma.node.findMany({ orderBy: { name: 'asc' } });
  },

  findById(id) {
    return prisma.node.findUnique({ where: { id } });
  },

  create(data) {
    return prisma.node.create({ data });
  },

  updateStatus(id, status) {
    return prisma.node.update({ where: { id }, data: { status } });
  },

  countByStatus() {
    return prisma.node.groupBy({
      by: ['status'],
      _count: { status: true },
    });
  },
};
