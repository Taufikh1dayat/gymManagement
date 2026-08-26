import { PrismaClient, Role, DayOfWeek, MembershipStatus, PaymentStatus, BookingStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding initial gym management data...');

  const salt = await bcrypt.genSalt(10);
  const adminPassword = await bcrypt.hash('admin123', salt);
  const staffPassword = await bcrypt.hash('staff123', salt);
  const trainerPassword = await bcrypt.hash('trainer123', salt);
  const memberPassword = await bcrypt.hash('member123', salt);

  // 1. Clean existing records (in reverse dependency order)
  await prisma.classBooking.deleteMany();
  await prisma.classSchedule.deleteMany();
  await prisma.class.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.membership.deleteMany();
  await prisma.membershipPlan.deleteMany();
  await prisma.trainer.deleteMany();
  await prisma.member.deleteMany();
  await prisma.user.deleteMany();

  // 2. Users & Profiles
  // Admin
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@gym.com',
      password: adminPassword,
      role: Role.ADMIN,
    },
  });

  // Staff
  const staffUser = await prisma.user.create({
    data: {
      email: 'staff@gym.com',
      password: staffPassword,
      role: Role.STAFF,
    },
  });

  // Trainer 1
  const trainerUser1 = await prisma.user.create({
    data: {
      email: 'trainer1@gym.com',
      password: trainerPassword,
      role: Role.TRAINER,
      trainer: {
        create: {
          fullName: 'Budi Santoso',
          phone: '081234567890',
          specialization: 'Bodybuilding & Strength Training',
          bio: 'Certified personal trainer with 8+ years experience in muscle hypertrophy and body transformation.',
        },
      },
    },
    include: { trainer: true },
  });

  // Trainer 2
  const trainerUser2 = await prisma.user.create({
    data: {
      email: 'trainer2@gym.com',
      password: trainerPassword,
      role: Role.TRAINER,
      trainer: {
        create: {
          fullName: 'Siti Rahma',
          phone: '081298765432',
          specialization: 'Yoga & Pilates',
          bio: 'Certified Yoga Alliance instructor focusing on flexibility, core stability, and mindfulness.',
        },
      },
    },
    include: { trainer: true },
  });

  // Member 1
  const memberUser1 = await prisma.user.create({
    data: {
      email: 'member@gym.com',
      password: memberPassword,
      role: Role.MEMBER,
      member: {
        create: {
          fullName: 'Andi Pratama',
          phone: '085678901234',
          address: 'Jl. Sudirman No. 45, Jakarta',
          emergencyContact: '085611223344 (Ayah)',
        },
      },
    },
    include: { member: true },
  });

  // 3. Membership Plans
  const planDaily = await prisma.membershipPlan.create({
    data: {
      name: 'Daily Pass',
      description: 'Akses penuh seluruh fasilitas gym selama 1 hari.',
      durationInDays: 1,
      price: 50000,
      isActive: true,
    },
  });

  const planMonthly = await prisma.membershipPlan.create({
    data: {
      name: 'Monthly Bronze',
      description: 'Akses tanpa batas fasilitas gym + 2 kelas gratis per minggu selama 30 hari.',
      durationInDays: 30,
      price: 350000,
      isActive: true,
    },
  });

  const planQuarterly = await prisma.membershipPlan.create({
    data: {
      name: 'Quarterly Silver (3 Bulan)',
      description: 'Akses tanpa batas fasilitas gym + gratis loker + akses semua kelas selama 90 hari.',
      durationInDays: 90,
      price: 900000,
      isActive: true,
    },
  });

  const planAnnual = await prisma.membershipPlan.create({
    data: {
      name: 'Annual Gold (1 Tahun)',
      description: 'Paket VIP tahunan, akses 24/7, gratis 5 sesi personal trainer, dan merchandise eksklusif.',
      durationInDays: 365,
      price: 3200000,
      isActive: true,
    },
  });

  // 4. Classes
  const classStrength = await prisma.class.create({
    data: {
      name: 'Power Hypertrophy & Strength',
      description: 'Latihan angkat beban terstruktur untuk membangun massa otot dan kekuatan inti.',
      capacity: 15,
    },
  });

  const classYoga = await prisma.class.create({
    data: {
      name: 'Vinyasa Flow Yoga',
      description: 'Gerakan dinamis yang menyatukan pernapasan dan kelenturan tubuh.',
      capacity: 20,
    },
  });

  const classHIIT = await prisma.class.create({
    data: {
      name: 'Fat Burning HIIT',
      description: 'Latihan interval intensitas tinggi untuk pembakaran kalori maksimal dan ketahanan kardio.',
      capacity: 25,
    },
  });

  // 5. Schedules
  if (trainerUser1.trainer && trainerUser2.trainer) {
    const schedule1 = await prisma.classSchedule.create({
      data: {
        classId: classStrength.id,
        trainerId: trainerUser1.trainer.id,
        dayOfWeek: DayOfWeek.MONDAY,
        startTime: '19:00',
        endTime: '20:30',
      },
    });

    const schedule2 = await prisma.classSchedule.create({
      data: {
        classId: classYoga.id,
        trainerId: trainerUser2.trainer.id,
        dayOfWeek: DayOfWeek.WEDNESDAY,
        startTime: '08:00',
        endTime: '09:15',
      },
    });

    const schedule3 = await prisma.classSchedule.create({
      data: {
        classId: classHIIT.id,
        trainerId: trainerUser1.trainer.id,
        dayOfWeek: DayOfWeek.SATURDAY,
        startTime: '07:30',
        endTime: '08:45',
      },
    });

    // 6. Member Active Membership & Payment
    if (memberUser1.member) {
      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(startDate.getDate() + 30);

      const membership = await prisma.membership.create({
        data: {
          memberId: memberUser1.member.id,
          planId: planMonthly.id,
          startDate,
          endDate,
          status: MembershipStatus.ACTIVE,
        },
      });

      await prisma.payment.create({
        data: {
          memberId: memberUser1.member.id,
          membershipId: membership.id,
          amount: 350000,
          paymentMethod: 'TRANSFER',
          status: PaymentStatus.PAID,
          paidAt: new Date(),
        },
      });

      // Sample attendance
      await prisma.attendance.create({
        data: {
          memberId: memberUser1.member.id,
          notes: 'Regular workout check-in',
        },
      });

      // Sample Class Booking
      const bookingDate = new Date();
      await prisma.classBooking.create({
        data: {
          memberId: memberUser1.member.id,
          scheduleId: schedule1.id,
          bookingDate,
          status: BookingStatus.BOOKED,
        },
      });
    }
  }

  console.log('Database seeded successfully!');
  console.log('Default credentials:');
  console.log('Admin:   admin@gym.com   / admin123');
  console.log('Staff:   staff@gym.com   / staff123');
  console.log('Trainer: trainer1@gym.com / trainer123');
  console.log('Member:  member@gym.com  / member123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
