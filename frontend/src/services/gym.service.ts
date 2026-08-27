import api from './api';

export const GymService = {
  // Dashboard Endpoints
  async getAdminDashboard() {
    const res = await api.get('/dashboard/admin');
    return res.data.data;
  },

  async getMemberDashboard() {
    const res = await api.get('/dashboard/member');
    return res.data.data;
  },

  async getTrainerDashboard() {
    const res = await api.get('/dashboard/trainer');
    return res.data.data;
  },

  // Attendance Endpoints
  async checkIn(identifier: string, notes?: string) {
    const res = await api.post('/attendance/check-in', { identifier, notes });
    return res.data;
  },

  async getTodayAttendance() {
    const res = await api.get('/attendance/today');
    return res.data.data;
  },

  // Classes & Schedules
  async getClasses() {
    const res = await api.get('/classes');
    return res.data.data;
  },

  async getSchedules() {
    const res = await api.get('/classes/schedules');
    return res.data.data;
  },

  async bookClass(scheduleId: string, bookingDate?: string) {
    const res = await api.post('/classes/bookings', { scheduleId, bookingDate });
    return res.data;
  },

  async cancelBooking(bookingId: string) {
    const res = await api.delete(`/classes/bookings/${bookingId}`);
    return res.data;
  },

  // Membership & Plans
  async getMembershipPlans(activeOnly = true) {
    const res = await api.get(`/membership-plans/plans?activeOnly=${activeOnly}`);
    return res.data.data;
  },

  async subscribePlan(planId: string) {
    const res = await api.post('/membership-plans/subscribe', { planId });
    return res.data.data;
  },

  // Payments
  async recordPayment(membershipId: string, amount: number, paymentMethod = 'CASH') {
    const res = await api.post('/payments', {
      membershipId,
      amount,
      paymentMethod,
      status: 'PAID',
    });
    return res.data.data;
  },
};
