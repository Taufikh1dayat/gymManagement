import { Request, Response, NextFunction } from 'express';
import { MemberService } from '../services/member.service';
import { successResponse } from '../utils/response.util';
import { AppError } from '../middlewares/error.middleware';

export class MemberController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const search = req.query.search as string | undefined;
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;

      const result = await MemberService.getAllMembers(search, page, limit);
      return successResponse(res, 'Daftar member berhasil diambil', result);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const user = req.user;
      if (user?.role === 'MEMBER' && user.memberId !== id) {
        throw new AppError('Anda tidak memiliki izin untuk mengakses data profil ini', 403);
      }

      const member = await MemberService.getMemberById(id);
      return successResponse(res, 'Detail member berhasil diambil', member);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const member = await MemberService.createMember(req.body);
      return successResponse(res, 'Member baru berhasil dibuat', member, 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const user = req.user;
      if (user?.role === 'MEMBER' && user.memberId !== id) {
        throw new AppError('Anda tidak memiliki izin untuk mengubah data profil ini', 403);
      }

      const updated = await MemberService.updateMember(id, req.body);
      return successResponse(res, 'Profil member berhasil diperbarui', updated);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await MemberService.deleteMember(id);
      return successResponse(res, result.message);
    } catch (error) {
      next(error);
    }
  }
}
