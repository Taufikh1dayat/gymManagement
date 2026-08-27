import { Router } from 'express';
import { MembershipController } from '../controllers/membership.controller';
import { validateRequest } from '../middlewares/validate.middleware';
import {
  createMembershipPlanSchema,
  updateMembershipPlanSchema,
  subscribeMembershipSchema,
  updateMembershipStatusSchema,
} from '../validators/membership.validator';
import { authenticate } from '../middlewares/auth.middleware';
import { requireRoles } from '../middlewares/role.middleware';
import { Role } from '@prisma/client';

const router = Router();

// Public / Protected Plan Routes
router.get('/plans', MembershipController.getAllPlans);
router.get('/plans/:id', MembershipController.getPlanById);
router.post('/plans', authenticate, requireRoles(Role.ADMIN), validateRequest(createMembershipPlanSchema), MembershipController.createPlan);
router.patch('/plans/:id', authenticate, requireRoles(Role.ADMIN), validateRequest(updateMembershipPlanSchema), MembershipController.updatePlan);
router.delete('/plans/:id', authenticate, requireRoles(Role.ADMIN), MembershipController.deletePlan);

// Member Subscription Routes
router.get('/my', authenticate, MembershipController.getMyMembership);
router.post('/subscribe', authenticate, validateRequest(subscribeMembershipSchema), MembershipController.subscribe);
router.get('/', authenticate, requireRoles(Role.ADMIN, Role.STAFF), MembershipController.getAllMemberships);
router.patch('/:id/status', authenticate, requireRoles(Role.ADMIN, Role.STAFF), validateRequest(updateMembershipStatusSchema), MembershipController.updateStatus);

export default router;
