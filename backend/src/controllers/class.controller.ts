import { Request, Response, NextFunction } from 'express';
import { ClassService } from '../services/class.service';
import { successResponse } from '../utils/response.util';
import { AppError } from '../middlewares/error.middleware';

export class ClassController {
  // Classes
  static async getAllClasses(req: Request, res: Response, next: NextFunction) {
    try {
      const classes = await ClassService.getAllClasses();
      return successResponse(res, 'Daftar kelas kebugaran berhasil diambil', classes);
    } catch (error) {
      next(error);
    }
  }

  static async getClassById(req: Request, res: Response, next: NextFunction) {
    try {
      const gymClass = await ClassService.getClassById(req.params.id);
      return successResponse(res, 'Detail kelas berhasil diambil', gymClass);
    } catch (error) {
      next(error);
    }
  }

  static async createClass(req: Request, res: Response, next: NextFunction) {
    try {
      const gymClass = await ClassService.createClass(req.body);
      return successResponse(res, 'Kelas baru berhasil dibuat', gymClass, 201);
    } catch (error) {
      next(error);
    }
  }

  static async updateClass(req: Request, res: Response, next: NextFunction) {
    try {
      const gymClass = await ClassService.updateClass(req.params.id, req.body);
      return successResponse(res, 'Kelas berhasil diperbarui', gymClass);
    } catch (error) {
      next(error);
    }
  }

  static async deleteClass(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await ClassService.deleteClass(req.params.id);
      return successResponse(res, result.message);
    } catch (error) {
      next(error);
    }
  }

  // Schedules
  static async getAllSchedules(req: Request, res: Response, next: NextFunction) {
    try {
      const schedules = await ClassService.getAllSchedules();
      return successResponse(res, 'Daftar jadwal kelas berhasil diambil', schedules);
    } catch (error) {
      next(error);
    }
  }

  static async createSchedule(req: Request, res: Response, next: NextFunction) {
    try {
      const schedule = await ClassService.createSchedule(req.body);
      return successResponse(res, 'Jadwal kelas baru berhasil dibuat', schedule, 201);
    } catch (error) {
      next(error);
    }
  }

  static async deleteSchedule(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await ClassService.deleteSchedule(req.params.id);
      return successResponse(res, result.message);
    } catch (error) {
      next(error);
    }
  }

  // Bookings
  static async bookClass(req: Request, res: Response, next: NextFunction) {
    try {
      const memberId = req.user?.memberId;
      if (!memberId) {
        throw new AppError('Hanya akun member yang dapat melakukan booking kelas', 403);
      }
      const booking = await ClassService.bookClass(req.body, memberId);
      return successResponse(res, 'Sesi kelas berhasil dibooking!', booking, 201);
    } catch (error) {
      next(error);
    }
  }

  static async cancelBooking(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const memberId = req.user?.role === 'MEMBER' ? req.user.memberId : undefined;
      const result = await ClassService.cancelBooking(id, memberId);
      return successResponse(res, 'Booking kelas berhasil dibatalkan', result);
    } catch (error) {
      next(error);
    }
  }

  static async getMyBookings(req: Request, res: Response, next: NextFunction) {
    try {
      const memberId = req.user?.memberId;
      if (!memberId) {
        return successResponse(res, 'Daftar booking', []);
      }
      const bookings = await ClassService.getMyBookings(memberId);
      return successResponse(res, 'Daftar booking member berhasil diambil', bookings);
    } catch (error) {
      next(error);
    }
  }


  static async markAttended(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await ClassService.markAttended(id);
      return successResponse(res, 'Peserta berhasil ditandai hadir', result);
    } catch (error) {
      next(error);
    }
  }
  static async getScheduleRoster(req: Request, res: Response, next: NextFunction) {
    try {
      const { scheduleId } = req.params;
      const date = req.query.date as string | undefined;
      const roster = await ClassService.getScheduleRoster(scheduleId, date);
      return successResponse(res, 'Daftar peserta kelas berhasil diambil', roster);
    } catch (error) {
      next(error);
    }
  }
}
