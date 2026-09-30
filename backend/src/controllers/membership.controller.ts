import { Request, Response, NextFunction } from 'express';
import { MembershipService } from '../services/membership.service';
import { successResponse } from '../utils/response.util';
import { MembershipStatus } from '@prisma/client';

export class MembershipController {
  // Plan endpoints
  static async getAllPlans(req: Request, res: Response, next: NextFunction) {
    try {
      const activeOnly = req.query.activeOnly === 'true';
      const plans = await MembershipService.getAllPlans(activeOnly);
      return successResponse(res, 'Daftar paket membership berhasil diambil', plans);
    } catch (error) {
      next(error);
    }
  }

  static async getPlanById(req: Request, res: Response, next: NextFunction) {
    try {
      const plan = await MembershipService.getPlanById(req.params.id);
      return successResponse(res, 'Detail paket membership berhasil diambil', plan);
    } catch (error) {
      next(error);
    }
  }

  static async createPlan(req: Request, res: Response, next: NextFunction) {
    try {
      const plan = await MembershipService.createPlan(req.body);
      return successResponse(res, 'Paket membership baru berhasil dibuat', plan, 201);
    } catch (error) {
      next(error);
    }
  }

  static async updatePlan(req: Request, res: Response, next: NextFunction) {
    try {
      const plan = await MembershipService.updatePlan(req.params.id, req.body);
      return successResponse(res, 'Paket membership berhasil diperbarui', plan);
    } catch (error) {
      next(error);
    }
  }

  static async deletePlan(req: Request, res: Response, next: NextFunction) {
    try {
      const plan = await MembershipService.deletePlan(req.params.id);
      return successResponse(res, 'Paket membership dinonaktifkan', plan);
    } catch (error) {
      next(error);
    }
  }

  // Subscription endpoints
  static async subscribe(req: Request, res: Response, next: NextFunction) {
    try {
      const actingMemberId = req.user?.memberId;
      const userRole = req.user?.role;
      const membership = await MembershipService.subscribe(req.body, actingMemberId, userRole);
      return successResponse(res, 'Pendaftaran membership berhasil dibuat', membership, 201);
    } catch (error) {
      next(error);
    }
  }

  static async getMyMembership(req: Request, res: Response, next: NextFunction) {
    try {
      const memberId = req.user?.memberId;
      if (!memberId) {
        return successResponse(res, 'Bukan akun member', null);
      }
      const membership = await MembershipService.getMyMembership(memberId);
      return successResponse(res, 'Status membership berhasil diambil', membership);
    } catch (error) {
      next(error);
    }
  }

  static async getAllMemberships(req: Request, res: Response, next: NextFunction) {
    try {
      const status = req.query.status as MembershipStatus | undefined;
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;

      const result = await MembershipService.getAllMemberships(status, page, limit);
      return successResponse(res, 'Daftar keanggotaan berhasil diambil', result);
    } catch (error) {
      next(error);
    }
  }

  static async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const updated = await MembershipService.updateMembershipStatus(id, status);
      return successResponse(res, 'Status membership berhasil diperbarui', updated);
    } catch (error) {
      next(error);
    }
  }
}
