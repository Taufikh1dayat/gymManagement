import { Router } from 'express';
import { AttendanceController } from '../controllers/attendance.controller';
import { validateRequest } from '../middlewares/validate.middleware';
import { checkInSchema } from '../validators/attendance.validator';
import { authenticate } from '../middlewares/auth.middleware';
import { requireRoles } from '../middlewares/role.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticate);

router.post('/check-in', requireRoles(Role.ADMIN, Role.STAFF), validateRequest(checkInSchema), AttendanceController.checkIn);
router.get('/today', requireRoles(Role.ADMIN, Role.STAFF), AttendanceController.getToday);
router.get('/my', AttendanceController.getMyAttendances);
router.get('/', requireRoles(Role.ADMIN, Role.STAFF), AttendanceController.getAll);

export default router;
