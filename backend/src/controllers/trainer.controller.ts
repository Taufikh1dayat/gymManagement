import { Request, Response, NextFunction } from 'express';
import { TrainerService } from '../services/trainer.service';
import { successResponse } from '../utils/response.util';
import { AppError } from '../middlewares/error.middleware';

export class TrainerController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const trainers = await TrainerService.getAllTrainers();
      return successResponse(res, 'Daftar trainer berhasil diambil', trainers);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const trainer = await TrainerService.getTrainerById(id);
      return successResponse(res, 'Detail trainer berhasil diambil', trainer);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const trainer = await TrainerService.createTrainer(req.body);
      return successResponse(res, 'Trainer baru berhasil ditambahkan', trainer, 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const user = req.user;
      if (user?.role === 'TRAINER' && user.trainerId !== id) {
        throw new AppError('Anda tidak memiliki izin untuk mengubah profil trainer ini', 403);
      }

      const updated = await TrainerService.updateTrainer(id, req.body);
      return successResponse(res, 'Profil trainer berhasil diperbarui', updated);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await TrainerService.deleteTrainer(id);
      return successResponse(res, result.message);
    } catch (error) {
      next(error);
    }
  }
}
