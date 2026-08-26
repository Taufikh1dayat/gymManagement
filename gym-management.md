# Gym Management System

## 1. Konsep

Website gym full-stack yang menggabungkan **website publik** dan **Gym Management System**.

Tujuan utama:
- Menampilkan informasi gym secara profesional.
- Mengelola member, membership, trainer, kelas, absensi, dan pembayaran.
- Menyediakan dashboard berbeda untuk Admin/Staff/Trainer/Member.
- Mengutamakan business logic dan database relational, bukan menambah banyak teknologi.

---

## 2. Fitur Utama

### Website Publik
- Home
- About
- Membership / Pricing
- Trainer
- Classes & Schedule
- Facilities
- Contact

### Authentication & Role
Role:
- ADMIN
- STAFF
- TRAINER
- MEMBER

### Member Management
- CRUD member
- Profil member
- Status membership
- Riwayat membership
- Riwayat pembayaran
- Riwayat absensi

### Membership
- Membership plan
- Durasi
- Harga
- Tanggal mulai
- Tanggal berakhir
- Status: ACTIVE / EXPIRED / PENDING / CANCELLED

### Attendance
- Check-in member
- Validasi membership aktif
- Riwayat check-in
- Admin/staff dapat melihat absensi

### Trainer
- Profil trainer
- Spesialisasi
- Jadwal trainer

### Classes
- Daftar kelas
- Jadwal kelas
- Trainer
- Kapasitas kelas
- Booking member
- Pencegahan duplicate booking
- Status FULL ketika kapasitas tercapai

### Payment
- Pencatatan pembayaran
- Status: PENDING / PAID / FAILED / CANCELLED
- Aktivasi membership setelah pembayaran berhasil

### Dashboard
Admin/Staff:
- Total member
- Member aktif
- Attendance hari ini
- Revenue
- Membership terbaru
- Pembayaran terbaru

Member:
- Status membership
- Sisa masa aktif
- Riwayat attendance
- Booking kelas
- Riwayat pembayaran

---

## 3. Business Logic Penting

### Membership
- Membership aktif hanya jika pembayaran berhasil.
- Membership otomatis memiliki start date dan end date.
- Member dengan membership expired tidak dapat melakukan check-in.

### Attendance
```text
Member Check-in
      ↓
Cari Member
      ↓
Membership Aktif?
 ├── Tidak → Tolak
 └── Ya → Simpan Attendance
```

### Class Booking
```text
Booking Kelas
      ↓
Membership Aktif?
 ├── Tidak → Tolak
 └── Ya
       ↓
Cek Duplicate Booking
       ↓
Cek Kapasitas
 ├── Penuh → Tolak
 └── Tersedia → Simpan Booking
```

### Payment
```text
Create Payment
      ↓
PENDING
      ↓
PAID
      ↓
Aktifkan Membership
```

Untuk MVP, payment gateway belum diperlukan. Gunakan pencatatan payment internal terlebih dahulu.

---

## 4. Database

### Entitas Utama
- users
- members
- membership_plans
- memberships
- payments
- attendances
- trainers
- classes
- class_schedules
- class_bookings

### Relasi Utama
```text
USER
 ├── MEMBER
 ├── ADMIN
 ├── STAFF
 └── TRAINER

MEMBER
 ├── MEMBERSHIP
 ├── PAYMENT
 ├── ATTENDANCE
 └── CLASS_BOOKING

MEMBERSHIP
 └── MEMBERSHIP_PLAN

CLASS_BOOKING
 └── CLASS_SCHEDULE
       ├── CLASS
       └── TRAINER
```

Database:
**PostgreSQL**

ORM:
**Prisma**

---

## 5. Stack Final

### Frontend
- React
- Vite
- TypeScript
- Tailwind CSS
- React Router
- TanStack Query

### Backend
- Node.js
- Express.js
- TypeScript
- Prisma
- Zod

### Database
- PostgreSQL

### Authentication
- JWT
- Role Based Access Control

### File Storage
- Local storage untuk MVP

---

## 6. Tidak Digunakan di MVP

Agar project tetap sederhana dan fokus, teknologi berikut tidak wajib digunakan di tahap awal:

- Redux
- GraphQL
- Next.js
- Cloudinary
- Midtrans
- Resend
- QR Check-in
- Automated testing framework
- Docker untuk seluruh aplikasi

Tambahkan hanya ketika benar-benar dibutuhkan.

---

## 7. Arsitektur

```text
┌──────────────────────────────┐
│       React + Vite           │
│ TypeScript + Tailwind CSS    │
└──────────────┬───────────────┘
               │ HTTP / REST
               ↓
┌──────────────────────────────┐
│      Express + Node.js       │
│           REST API           │
│                              │
│ Auth                         │
│ Members                      │
│ Memberships                  │
│ Attendance                   │
│ Classes                      │
│ Bookings                     │
│ Trainers                     │
│ Payments                     │
└──────────────┬───────────────┘
               │ Prisma
               ↓
┌──────────────────────────────┐
│         PostgreSQL           │
└──────────────────────────────┘
```

---

## 8. Struktur Backend

```text
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── utils/
│   ├── types/
│   ├── app.ts
│   └── server.ts
│
└── prisma/
    ├── schema.prisma
    └── seed.ts
```

---

## 9. Endpoint Utama

```text
/api/auth
/api/members
/api/membership-plans
/api/memberships
/api/payments
/api/attendance
/api/trainers
/api/classes
/api/class-schedules
/api/class-bookings
/api/dashboard
```

Contoh:

```text
POST   /api/auth/login

GET    /api/members
POST   /api/members
GET    /api/members/:id
PATCH  /api/members/:id
DELETE /api/members/:id

GET    /api/membership-plans
POST   /api/memberships

POST   /api/attendance/check-in

GET    /api/classes
POST   /api/class-bookings
DELETE /api/class-bookings/:id

GET    /api/dashboard
```

---

## 10. Tahapan Pengembangan

### Phase 1 — Foundation
- Setup React + Vite + TypeScript
- Setup Express + TypeScript
- Setup PostgreSQL + Prisma
- Setup authentication
- Setup role authorization

### Phase 2 — Core Management
- Member CRUD
- Membership plan
- Membership
- Payment
- Trainer
- Classes
- Schedule

### Phase 3 — Business Logic
- Membership expiration
- Attendance/check-in
- Class booking
- Capacity validation
- Duplicate booking prevention
- Payment → membership activation

### Phase 4 — Dashboard
- Admin dashboard
- Staff dashboard
- Trainer dashboard
- Member dashboard
- Statistik dasar

### Phase 5 — Enhancement
Tambahkan hanya jika dibutuhkan:
- Payment gateway
- QR check-in
- Cloud storage
- Email notification
- Automated testing
- Docker
- Deployment optimization

---

## 11. Prinsip Pengembangan

1. **Simple stack, strong business logic.**
2. Setiap teknologi harus memiliki fungsi yang jelas.
3. Database harus terstruktur dan memiliki foreign key serta constraint yang tepat.
4. Validasi dilakukan di backend.
5. Authorization dilakukan berdasarkan role.
6. Hindari over-engineering.
7. Bangun MVP terlebih dahulu sebelum menambah integrasi eksternal.

---

## 12. Target Akhir

Hasil akhir adalah **Gym Management Platform** yang memiliki:

- Website publik profesional.
- REST API.
- PostgreSQL relational database.
- Authentication & RBAC.
- Member management.
- Membership management.
- Attendance.
- Class booking.
- Trainer management.
- Payment management.
- Dashboard & reporting dasar.

Stack final:

**React + Vite + TypeScript + Tailwind CSS + React Router + TanStack Query + Node.js + Express + Prisma + Zod + PostgreSQL + JWT**
