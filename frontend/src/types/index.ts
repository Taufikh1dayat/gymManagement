export type Role = 'ADMIN' | 'STAFF' | 'TRAINER' | 'MEMBER';

export interface User {
  id: string;
  email: string;
  role: Role;
  createdAt: string;
  member?: MemberProfile;
  trainer?: TrainerProfile;
}

export interface MemberProfile {
  id: string;
  userId?: string;
  fullName: string;
  phone?: string;
  address?: string;
  emergencyContact?: string;
  profilePicture?: string;
  memberships?: Membership[];
}

export interface TrainerProfile {
  id: string;
  userId?: string;
  fullName: string;
  phone?: string;
  bio?: string;
  specialization?: string;
  profilePicture?: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  description?: string;
  durationInDays: number;
  price: number;
  isActive: boolean;
}

export interface Membership {
  id: string;
  memberId: string;
  planId: string;
  startDate?: string;
  endDate?: string;
  status: 'PENDING' | 'ACTIVE' | 'EXPIRED' | 'CANCELLED';
  plan?: MembershipPlan;
}

export interface GymClass {
  id: string;
  name: string;
  description?: string;
  capacity: number;
  imageUrl?: string;
  schedules?: ClassSchedule[];
}

export interface ClassSchedule {
  id: string;
  classId: string;
  trainerId: string;
  dayOfWeek: 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';
  startTime: string;
  endTime: string;
  class?: GymClass;
  trainer?: TrainerProfile;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: any;
}
