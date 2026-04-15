import { Router } from 'express';
import { nodeController } from '../controllers/node.controller.js';

const router = Router();

router.get('/', nodeController.getAll);
router.get('/:id', nodeController.getById);
router.post('/', nodeController.create);

export default router;
