import { nodeRepository } from '../repositories/node.repository.js';

export const nodeService = {
  async getAllNodes() {
    return nodeRepository.findAll();
  },

  async getNodeById(id) {
    const node = await nodeRepository.findById(id);
    if (!node) {
      const error = new Error('Nodo no encontrado');
      error.status = 404;
      throw error;
    }
    return node;
  },

  async createNode(payload) {
    return nodeRepository.create(payload);
  },
};
