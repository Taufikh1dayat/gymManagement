import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { requireRoles } from '../middlewares/role.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticate);

router.get('/admin', requireRoles(Role.ADMIN, Role.STAFF), DashboardController.getAdminStats);
router.get('/member', requireRoles(Role.MEMBER, Role.ADMIN), DashboardController.getMemberStats);
router.get('/trainer', requireRoles(Role.TRAINER, Role.ADMIN), DashboardController.getTrainerStats);

export default router;
