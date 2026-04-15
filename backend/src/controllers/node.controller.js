import { nodeService } from '../services/node.service.js';

export const nodeController = {
  async getAll(req, res, next) {
    try {
      const nodes = await nodeService.getAllNodes();
      res.json(nodes);
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const node = await nodeService.getNodeById(req.params.id);
      res.json(node);
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const node = await nodeService.createNode(req.body);
      res.status(201).json(node);
    } catch (error) {
      next(error);
    }
  },
};
