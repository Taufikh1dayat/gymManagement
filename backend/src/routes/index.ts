import { Router, Request, Response } from 'express';
import authRoutes from './auth.routes';
import memberRoutes from './member.routes';
import membershipRoutes from './membership.routes';
import paymentRoutes from './payment.routes';
import attendanceRoutes from './attendance.routes';
import trainerRoutes from './trainer.routes';
import classRoutes from './class.routes';
import dashboardRoutes from './dashboard.routes';
import { successResponse } from '../utils/response.util';

const router = Router();

// Health Check
router.get('/health', (_req: Request, res: Response) => {
  return successResponse(res, 'Gym Management API is running', {
    status: 'UP',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Resource Routes
router.use('/auth', authRoutes);
router.use('/members', memberRoutes);
router.use('/membership-plans', membershipRoutes);
router.use('/memberships', membershipRoutes);
router.use('/payments', paymentRoutes);
router.use('/attendance', attendanceRoutes);
router.use('/trainers', trainerRoutes);
router.use('/classes', classRoutes);
router.use('/class-schedules', classRoutes);
router.use('/class-bookings', classRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;
