import { Router } from 'express';
import { TrainerController } from '../controllers/trainer.controller';
import { validateRequest } from '../middlewares/validate.middleware';
import { createTrainerSchema, updateTrainerSchema } from '../validators/trainer.validator';
import { authenticate } from '../middlewares/auth.middleware';
import { requireRoles } from '../middlewares/role.middleware';
import { Role } from '@prisma/client';

const router = Router();

// Public routes
router.get('/', TrainerController.getAll);
router.get('/:id', TrainerController.getById);

// Admin routes
router.post('/', authenticate, requireRoles(Role.ADMIN), validateRequest(createTrainerSchema), TrainerController.create);
router.patch('/:id', authenticate, requireRoles(Role.ADMIN, Role.TRAINER), validateRequest(updateTrainerSchema), TrainerController.update);
router.delete('/:id', authenticate, requireRoles(Role.ADMIN), TrainerController.delete);

export default router;
