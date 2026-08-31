import { prisma } from '../config/prisma';
import { CreateClassInput, CreateScheduleInput, BookClassInput } from '../validators/class.validator';
import { AppError } from '../middlewares/error.middleware';
import { BookingStatus, MembershipStatus } from '@prisma/client';

export class ClassService {
  // --- CLASSES ---
  static async getAllClasses() {
    return prisma.class.findMany({
      include: {
        schedules: {
          include: {
            trainer: true,
            _count: {
              select: { bookings: { where: { status: BookingStatus.BOOKED } } },
            },
          },
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  static async getClassById(id: string) {
    const gymClass = await prisma.class.findUnique({
      where: { id },
      include: {
        schedules: {
          include: {
            trainer: true,
            bookings: {
              where: { status: BookingStatus.BOOKED },
              include: { member: true },
            },
          },
        },
      },
    });

    if (!gymClass) throw new AppError('Kelas tidak ditemukan', 404);
    return gymClass;
  }

  static async createClass(input: CreateClassInput) {
    return prisma.class.create({ data: input });
  }

  static async updateClass(id: string, input: Partial<CreateClassInput>) {
    await this.getClassById(id);
    return prisma.class.update({ where: { id }, data: input });
  }

  static async deleteClass(id: string) {
    await this.getClassById(id);
    await prisma.class.delete({ where: { id } });
    return { message: 'Kelas berhasil dihapus' };
  }

  // --- SCHEDULES ---
  static async getAllSchedules() {
    return prisma.classSchedule.findMany({
      include: {
        class: true,
        trainer: true,
        _count: {
          select: { bookings: { where: { status: BookingStatus.BOOKED } } },
        },
      },
      orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
    });
  }

  static async createSchedule(input: CreateScheduleInput) {
    return prisma.classSchedule.create({
      data: input,
      include: { class: true, trainer: true },
    });
  }

  static async deleteSchedule(id: string) {
    await prisma.classSchedule.delete({ where: { id } });
    return { message: 'Jadwal kelas berhasil dihapus' };
  }

  // --- CLASS BOOKING (ROBUST BUSINESS LOGIC) ---
  static async bookClass(input: BookClassInput, memberId: string) {
    // 1. Check member & active membership
    const member = await prisma.member.findUnique({
      where: { id: memberId },
      include: {
        memberships: {
          where: { status: MembershipStatus.ACTIVE },
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });

    if (!member) {
      throw new AppError('Member tidak ditemukan', 404);
    }

    const activeMembership = member.memberships[0];
    const now = new Date();

    if (!activeMembership || (activeMembership.endDate && activeMembership.endDate < now)) {
      throw new AppError('Booking Gagal: Anda harus memiliki paket membership yang aktif untuk booking kelas.', 403);
    }

    // 2. Check schedule & capacity
    const schedule = await prisma.classSchedule.findUnique({
      where: { id: input.scheduleId },
      include: { class: true, trainer: true },
    });

    if (!schedule) {
      throw new AppError('Jadwal kelas tidak ditemukan', 404);
    }

    // Parse booking date (defaults to today's date if not provided)
    const bookingDate = input.bookingDate ? new Date(input.bookingDate) : new Date();
    bookingDate.setHours(0, 0, 0, 0);

    // 3. Duplicate booking prevention
    const existingBooking = await prisma.classBooking.findFirst({
      where: {
        memberId,
        scheduleId: schedule.id,
        bookingDate,
        status: BookingStatus.BOOKED,
      },
    });

    if (existingBooking) {
      throw new AppError('Anda sudah terdaftar pada sesi kelas ini.', 400);
    }

    // 4. Capacity validation
    const currentBookingsCount = await prisma.classBooking.count({
      where: {
        scheduleId: schedule.id,
        bookingDate,
        status: BookingStatus.BOOKED,
      },
    });

    if (currentBookingsCount >= schedule.class.capacity) {
      throw new AppError(`Kelas Penuh: Kapasitas maksimal ${schedule.class.capacity} peserta telah tercapai.`, 400);
    }

    // 5. Create booking
    const booking = await prisma.classBooking.create({
      data: {
        memberId,
        scheduleId: schedule.id,
        bookingDate,
        status: BookingStatus.BOOKED,
      },
      include: {
        schedule: {
          include: { class: true, trainer: true },
        },
      },
    });

    return booking;
  }


  static async markAttended(bookingId: string) {
    const booking = await prisma.classBooking.findUnique({
      where: { id: bookingId },
    });
    if (!booking) {
      throw new AppError('Booking tidak ditemukan', 404);
    }
    if (booking.status !== BookingStatus.BOOKED) {
      throw new AppError('Hanya booking dengan status BOOKED yang bisa ditandai hadir', 400);
    }
    return prisma.classBooking.update({
      where: { id: bookingId },
      data: { status: BookingStatus.ATTENDED },
      include: {
        member: true,
        schedule: { include: { class: true, trainer: true } },
      },
    });
  }
  static async cancelBooking(bookingId: string, memberId?: string) {
    const booking = await prisma.classBooking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      throw new AppError('Booking tidak ditemukan', 404);
    }

    if (memberId && booking.memberId !== memberId) {
      throw new AppError('Anda tidak memiliki izin untuk membatalkan booking ini', 403);
    }

    return prisma.classBooking.update({
      where: { id: bookingId },
      data: { status: BookingStatus.CANCELLED },
      include: {
        schedule: { include: { class: true, trainer: true } },
      },
    });
  }

  static async getMyBookings(memberId: string) {
    return prisma.classBooking.findMany({
      where: { memberId },
      include: {
        schedule: {
          include: { class: true, trainer: true },
        },
      },
      orderBy: { bookingDate: 'desc' },
    });
  }

  static async getScheduleRoster(scheduleId: string, date?: string) {
    const bookingDate = date ? new Date(date) : new Date();
    bookingDate.setHours(0, 0, 0, 0);

    return prisma.classBooking.findMany({
      where: {
        scheduleId,
        bookingDate,
        status: BookingStatus.BOOKED,
      },
      include: {
        member: {
          include: {
            user: { select: { email: true } },
            memberships: {
              include: { plan: true },
              take: 1,
            },
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  }
}
