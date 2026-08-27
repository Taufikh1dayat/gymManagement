import { Request, Response, NextFunction } from 'express';
import { DashboardService } from '../services/dashboard.service';
import { successResponse } from '../utils/response.util';
import { AppError } from '../middlewares/error.middleware';

export class DashboardController {
  static async getAdminStats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await DashboardService.getAdminStats();
      return successResponse(res, 'Statistik admin & operasional berhasil diambil', stats);
    } catch (error) {
      next(error);
    }
  }

  static async getMemberStats(req: Request, res: Response, next: NextFunction) {
    try {
      const memberId = req.user?.memberId;
      if (!memberId) {
        throw new AppError('Profil member tidak ditemukan pada akun ini', 404);
      }
      const stats = await DashboardService.getMemberStats(memberId);
      return successResponse(res, 'Data dashboard member berhasil diambil', stats);
    } catch (error) {
      next(error);
    }
  }

  static async getTrainerStats(req: Request, res: Response, next: NextFunction) {
    try {
      const trainerId = req.user?.trainerId;
      if (!trainerId) {
        throw new AppError('Profil trainer tidak ditemukan pada akun ini', 404);
      }
      const stats = await DashboardService.getTrainerStats(trainerId);
      return successResponse(res, 'Data dashboard trainer berhasil diambil', stats);
    } catch (error) {
      next(error);
    }
  }
}
