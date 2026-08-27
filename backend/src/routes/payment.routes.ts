import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';
import { validateRequest } from '../middlewares/validate.middleware';
import { createPaymentSchema, updatePaymentStatusSchema } from '../validators/payment.validator';
import { authenticate } from '../middlewares/auth.middleware';
import { requireRoles } from '../middlewares/role.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticate);

router.post('/', validateRequest(createPaymentSchema), PaymentController.create);
router.get('/', requireRoles(Role.ADMIN, Role.STAFF), PaymentController.getAll);
router.get('/my', PaymentController.getMyPayments);
router.patch('/:id/status', requireRoles(Role.ADMIN, Role.STAFF), validateRequest(updatePaymentStatusSchema), PaymentController.updateStatus);

export default router;
