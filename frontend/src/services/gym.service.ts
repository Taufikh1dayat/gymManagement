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
  async subscribePlanForMember(memberId: string, planId: string) {
    const res = await api.post('/membership-plans/subscribe', { memberId, planId });
    return res.data.data;
  },

  async recordPaymentForMember(memberId: string, membershipId: string, amount: number, paymentMethod = 'CASH') {
    const res = await api.post('/payments', { memberId, membershipId, amount, paymentMethod, status: 'PAID' });
    return res.data.data;
  },
  async recordPayment(membershipId: string, amount: number, paymentMethod = 'CASH') {
    const res = await api.post('/payments', {
      membershipId,
      amount,
      paymentMethod,
      status: 'PAID',
    });
    return res.data.data;
  },

  async getMembers(search = '') {
    const res = await api.get(`/members?search=${encodeURIComponent(search)}&limit=50`);
    return res.data.data;
  },

  async createMember(input: any) {
    const res = await api.post('/members', input);
    return res.data.data;
  },

  async updateMember(id: string, input: any) {
    const res = await api.patch(`/members/${id}`, input);
    return res.data.data;
  },

  async deleteMember(id: string) {
    const res = await api.delete(`/members/${id}`);
    return res.data.data;
  },

  async createMembershipPlan(input: any) {
    const res = await api.post('/membership-plans/plans', input);
    return res.data.data;
  },

  async updateMembershipPlan(id: string, input: any) {
    const res = await api.patch(`/membership-plans/plans/${id}`, input);
    return res.data.data;
  },

  async deleteMembershipPlan(id: string) {
    const res = await api.delete(`/membership-plans/plans/${id}`);
    return res.data.data;
  },

  async createClass(input: any) {
    const res = await api.post('/classes', input);
    return res.data.data;
  },

  async updateClass(id: string, input: any) {
    const res = await api.patch(`/classes/${id}`, input);
    return res.data.data;
  },

  async deleteClass(id: string) {
    const res = await api.delete(`/classes/${id}`);
    return res.data.data;
  },

  async getTrainers() {
    const res = await api.get('/trainers');
    return res.data.data;
  },

  async createSchedule(input: any) {
    const res = await api.post('/classes/schedules', input);
    return res.data.data;
  },

  async deleteSchedule(id: string) {
    const res = await api.delete(`/classes/schedules/${id}`);
    return res.data.data;
  },

  async getMemberships(status = '') {
    const suffix = status ? `?status=${status}` : '';
    const res = await api.get(`/memberships${suffix}`);
    return res.data.data;
  },

  async getPayments() {
    const res = await api.get('/payments?limit=50');
    return res.data.data;
  },

  async getAttendances(search = '', date = '') {
    const params = new URLSearchParams({ limit: '50' });
    if (search) params.set('search', search);
    if (date) params.set('date', date);
    const res = await api.get(`/attendance?${params.toString()}`);
    return res.data.data;
  },

  async markBookingAttended(bookingId: string) {
    const res = await api.patch(`/classes/bookings/${bookingId}/attended`);
    return res.data.data;
  },
};