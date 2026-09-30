import { Request, Response, NextFunction } from 'express';
import { PaymentService } from '../services/payment.service';
import { successResponse } from '../utils/response.util';

export class PaymentController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const actingMemberId = req.user?.memberId;
      const userRole = req.user?.role;
      const payment = await PaymentService.createPayment(req.body, actingMemberId, userRole);
      return successResponse(res, 'Pembayaran berhasil dicatat & diproses', payment, 201);
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;

      const result = await PaymentService.getAllPayments(page, limit);
      return successResponse(res, 'Daftar transaksi pembayaran berhasil diambil', result);
    } catch (error) {
      next(error);
    }
  }

  static async getMyPayments(req: Request, res: Response, next: NextFunction) {
    try {
      const memberId = req.user?.memberId;
      if (!memberId) {
        return successResponse(res, 'Riwayat pembayaran', []);
      }
      const payments = await PaymentService.getMyPayments(memberId);
      return successResponse(res, 'Riwayat pembayaran berhasil diambil', payments);
    } catch (error) {
      next(error);
    }
  }

  static async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const payment = await PaymentService.updatePaymentStatus(id, status);
      return successResponse(res, 'Status pembayaran berhasil diperbarui', payment);
    } catch (error) {
      next(error);
    }
  }
}
