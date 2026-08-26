import { Router, Request, Response } from 'express';
import authRoutes from './auth.routes';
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

// Auth Routes
router.use('/auth', authRoutes);

// Placeholder routes for remaining resources
const placeholder = (resourceName: string) => (_req: Request, res: Response) => {
  return successResponse(res, `${resourceName} endpoint ready (Phase 2 implementation)`);
};

router.use('/members', placeholder('Members'));
router.use('/membership-plans', placeholder('Membership Plans'));
router.use('/memberships', placeholder('Memberships'));
router.use('/payments', placeholder('Payments'));
router.use('/attendance', placeholder('Attendance'));
router.use('/trainers', placeholder('Trainers'));
router.use('/classes', placeholder('Classes'));
router.use('/class-schedules', placeholder('Class Schedules'));
router.use('/class-bookings', placeholder('Class Bookings'));
router.use('/dashboard', placeholder('Dashboard'));

export default router;
