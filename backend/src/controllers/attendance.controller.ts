import { Request, Response, NextFunction } from 'express';
import { AttendanceService } from '../services/attendance.service';
import { successResponse } from '../utils/response.util';

export class AttendanceController {
  static async checkIn(req: Request, res: Response, next: NextFunction) {
    try {
      const { identifier, notes } = req.body;
      const result = await AttendanceService.checkIn(identifier, notes);
      return successResponse(res, 'Absensi berhasil! Akses masuk diizinkan.', result, 201);
    } catch (error) {
      next(error);
    }
  }

  static async getToday(req: Request, res: Response, next: NextFunction) {
    try {
      const attendances = await AttendanceService.getTodayAttendances();
      return successResponse(res, 'Daftar absensi hari ini berhasil diambil', attendances);
    } catch (error) {
      next(error);
    }
  }

  static async getMyAttendances(req: Request, res: Response, next: NextFunction) {
    try {
      const memberId = req.user?.memberId;
      if (!memberId) {
        return successResponse(res, 'Riwayat absensi', []);
      }
      const history = await AttendanceService.getMyAttendances(memberId);
      return successResponse(res, 'Riwayat absensi member berhasil diambil', history);
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;

      const search = req.query.search as string | undefined;
      const date = req.query.date as string | undefined;

      const result = await AttendanceService.getAllAttendances(page, limit, search, date);
      return successResponse(res, 'Semua data absensi berhasil diambil', result);
    } catch (error) {
      next(error);
    }
  }
}
