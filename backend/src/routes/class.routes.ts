import { Router } from 'express';
import { ClassController } from '../controllers/class.controller';
import { validateRequest } from '../middlewares/validate.middleware';
import {
  createClassSchema,
  createScheduleSchema,
  bookClassSchema,
} from '../validators/class.validator';
import { authenticate } from '../middlewares/auth.middleware';
import { requireRoles } from '../middlewares/role.middleware';
import { Role } from '@prisma/client';

const router = Router();

// Public class & schedule endpoints
router.get('/', ClassController.getAllClasses);
router.get('/schedules', ClassController.getAllSchedules);
router.get('/:id', ClassController.getClassById);

// Admin Class Management
router.post('/', authenticate, requireRoles(Role.ADMIN), validateRequest(createClassSchema), ClassController.createClass);
router.patch('/:id', authenticate, requireRoles(Role.ADMIN), ClassController.updateClass);
router.delete('/:id', authenticate, requireRoles(Role.ADMIN), ClassController.deleteClass);

// Admin Schedule Management
router.post('/schedules', authenticate, requireRoles(Role.ADMIN), validateRequest(createScheduleSchema), ClassController.createSchedule);
router.delete('/schedules/:id', authenticate, requireRoles(Role.ADMIN), ClassController.deleteSchedule);

// Class Bookings
router.post('/bookings', authenticate, validateRequest(bookClassSchema), ClassController.bookClass);
router.get('/bookings/my', authenticate, ClassController.getMyBookings);
router.delete('/bookings/:id', authenticate, ClassController.cancelBooking);
router.patch('/bookings/:id/attended', authenticate, requireRoles(Role.ADMIN, Role.TRAINER, Role.STAFF), ClassController.markAttended);

router.get('/schedules/:scheduleId/roster', authenticate, requireRoles(Role.ADMIN, Role.TRAINER, Role.STAFF), ClassController.getScheduleRoster);

export default router;
