# 🏋️‍♂️ KINETIC ATHLETIC CLUB — Gym Management System

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma_ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

**KINETIC Athletic Club Management System** adalah aplikasi web manajemen gym *full-stack* berbasis modern yang dirancang untuk mengelola seluruh ekosistem operasional klub kebugaran — mulai dari keanggotaan member, jadwal sesi kelas, penugasan pelatih (*trainer*), absensi front-desk (*check-in barcode*), hingga pencatatan transaksi keuangan.

---

## 🌟 Fitur Utama

### 1. 🛡️ Role-Based Access Control (RBAC) & Multi-Dashboard
Sistem memiliki 4 hak akses peran terpisah dengan antarmuka yang disesuaikan secara khusus:
- 👑 **Admin / Eksekutif**:
  - Ringkasan statistik performa gym secara *real-time* (total member, tingkat retensi, keterisian lantai gym, dan grafik pendapatan bulanan).
  - Peringatan dini member yang mendekati jatuh tempo (*contract expiration follow-up*).
  - Pencatatan transaksi kasir dan riwayat pembayaran invoice.
  - Laporan okupansi dan utilisasi kelas kebugaran.
- 🏢 **Staff / Resepsionis**:
  - Terminal scan barcode / email check-in instan di pintu masuk.
  - Verifikasi otomatis hak masuk (member aktif vs. member kedaluwarsa).
  - Pemantauan arus kedatangan member hari ini secara *real-time*.
- 🏋️‍♂️ **Personal Trainer**:
  - Agenda harian kelas yang dipimpin beserta hitung mundur waktu sesi berikutnya.
  - Daftar peserta terkonfirmasi (*confirmed athlete roster*) per sesi.
  - Pemantauan sisa kuota dan kapasitas kelas.
  - Kolom catatan instruksi teknis dan pemanasan pelatih.
- 👤 **Member / Atlet**:
  - Kartu Akses Gym Digital dilengkapi kode Barcode ID unik.
  - Indikator sisa masa aktif membership (*countdown days*).
  - Booking kelas kebugaran langsung dari jadwal mingguan.
  - Riwayat lengkap transaksi pembayaran dan status invoice lunas.

### 2. 🌐 Portal Publik & Pengalaman Pengguna Modern
- **Beranda Sinematik**: Informasi fasilitas, jam operasional, dan metrik kapasitas klub.
- **Jadwal Kelas Interaktif**: Filter kelas berdasarkan hari (Senin s/d Sabtu) dengan status kuota peserta riil.
- **Profil Trainer**: Daftar pelatih berlisensi (*CSCS, USAW, RYT-500*) beserta filosofi latihan dan formulir konsultasi privat.
- **Inventori Fasilitas**: Spesifikasi hardware (Eleiko Olympic decks, Hammer Strength, Sauna Finlandia 85°C & Cold Plunge 4°C).
- **Paket Membership Transparan**: Pilihan paket fleksibel (*Daily Pass, Monthly Bronze, Quarterly Silver, Annual Gold VIP*).
- **Tipografi & Desain Elegan**: Menggunakan font **Raleway** dengan palet warna bernuansa *dark athletic performance* yang nyaman di mata.

---

## 🛠️ Arsitektur & Teknologi

| Layer | Teknologi / Library |
| :--- | :--- |
| **Frontend** | React 18, Vite, TypeScript, Tailwind CSS, Lucide React, Axios, React Router DOM v6 |
| **Backend** | Node.js, Express.js, TypeScript, Prisma ORM, JSON Web Token (JWT), BCrypt, Zod |
| **Database** | MySQL (didukung Laragon / XAMPP / Native MySQL) |
| **Font Family** | Raleway (Google Fonts) |

---

## 📁 Struktur Direktori Proyek

```text
gymManagement/
├── backend/                  # REST API Service (Express + TypeScript)
│   ├── prisma/
│   │   ├── schema.prisma     # Skema relasional database Prisma (10 entitas)
│   │   └── seed.ts           # Data awal demo (Akun pengguna, paket, kelas, jadwal)
│   ├── src/
│   │   ├── config/           # Konfigurasi database & environment variable
│   │   ├── controllers/      # Controller pemrosesan request
│   │   ├── middlewares/      # Auth JWT, validasi Zod, error handling, & RBAC
│   │   ├── routes/           # Endpoint routing modular
│   │   ├── services/         # Business logic layer
│   │   ├── types/            # TypeScript interfaces & types
│   │   ├── utils/            # JWT helper, password hashing, & formatted response
│   │   └── validators/       # Skema validasi Zod
│   ├── .env.example          # Template konfigurasi environment backend
│   └── tsconfig.json
│
├── frontend/                 # Client Application (React 18 + Vite)
│   ├── src/
│   │   ├── components/       # Komponen modular (Navbar, Footer, DashboardLayout, Guard)
│   │   ├── contexts/         # React Context untuk State Auth & User Session
│   │   ├── pages/
│   │   │   ├── auth/         # Halaman Login & Register
│   │   │   ├── dashboard/    # 4 Dashboard Terpisah (Member, Admin, Staff, Trainer)
│   │   │   └── public/       # Halaman Publik (Home, About, Classes, Pricing, dll.)
│   │   ├── services/         # Axios instance & interceptors
│   │   ├── types/            # Frontend TypeScript type definitions
│   │   ├── index.css         # Styling dasar & konfigurasi font Raleway
│   │   └── main.tsx
│   ├── tailwind.config.js    # Konfigurasi tema Tailwind & warna brand
│   └── vite.config.ts        # Konfigurasi proxy API backend
│
├── gym-management.md         # Blueprint & spesifikasi arsitektur proyek
├── package.json              # Runner root untuk menjalankan full-stack
└── README.md
```

---

## 🚀 Panduan Instalasi & Menjalankan Proyek

### 1. Prasyarat Sistem
- **Node.js** versi 18.x atau lebih baru.
- **pnpm** atau **npm**.
- **MySQL Database Server** (aktif di port `3306`, misalnya via Laragon atau XAMPP).

---

### 2. Konfigurasi Database & Backend

1. Buka terminal dan masuk ke folder `backend`:
   ```bash
   cd backend
   ```

2. Instal dependensi backend:
   ```bash
   npm install
   ```

3. Salin file environment:
   ```bash
   cp .env.example .env
   ```
   *Pastikan `DATABASE_URL` di file `.env` sesuai dengan konfigurasi MySQL lokal Anda:*
   ```env
   PORT=5000
   NODE_ENV=development
   DATABASE_URL="mysql://root:@localhost:3306/gym_db"
   JWT_SECRET="super-secret-jwt-key-change-in-production"
   JWT_EXPIRES_IN="7d"
   CORS_ORIGIN="http://localhost:5173"
   ```

4. Buat database `gym_db` di MySQL Anda (misalnya melalui HeidiSQL, phpMyAdmin, atau MySQL CLI):
   ```sql
   CREATE DATABASE gym_db;
   ```

5. Jalankan migrasi skema dan *seeding* data awal:
   ```bash
   npx prisma db push
   npx tsx prisma/seed.ts
   ```

---

### 3. Konfigurasi Frontend

1. Buka terminal baru dan masuk ke folder `frontend`:
   ```bash
   cd frontend
   ```

2. Instal dependensi frontend:
   ```bash
   npm install
   ```

---

### 4. Menjalankan Aplikasi Secara Bersamaan

Anda dapat menjalankan kedua server langsung dari folder root proyek:
```bash
npm run dev
```

- **Frontend Client**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **Cek Status Server**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🔑 Akun Demo untuk Pengujian

Aplikasi dilengkapi dengan tombol *1-Click Demo Login* di halaman login, atau Anda dapat memasukkan kredensial berikut:

| Peran (Role) | Alamat Email | Password | Hak Akses & Fitur |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@gym.com` | `admin123` | Akses penuh seluruh laporan, manajemen data, dan keuangan |
| **Staff** | `staff@gym.com` | `staff123` | Terminal absensi pintu masuk dan verifikasi member |
| **Trainer** | `trainer1@gym.com` | `trainer123` | Manajemen jadwal melatih dan daftar nama peserta kelas |
| **Member** | `member@gym.com` | `member123` | Kartu digital member, booking kelas, dan riwayat pembayaran |

---

## 🗄️ Entitas Database (Prisma Schema)

Sistem menggunakan 10 tabel terelasi untuk menjamin integritas data:
1. `User`: Akun pengguna sistem dengan enkripsi password BCrypt.
2. `Member`: Data profil lengkap atlet / anggota gym.
3. `MembershipPlan`: Master paket keanggotaan (*Bronze, Silver, Gold, Daily*).
4. `Membership`: Kontrak aktif keanggotaan member beserta tanggal kedaluwarsa.
5. `Payment`: Pencatatan transaksi pembayaran dan nomor invoice unik.
6. `Attendance`: Log absensi kehadiran check-in member di lantai gym.
7. `Trainer`: Profil master coach, spesialisasi, dan lisensi akreditasi.
8. `Class`: Data master disiplin kelas kebugaran.
9. `ClassSchedule`: Jadwal sesi kelas mingguan (hari, jam, kapasitas kuota).
10. `ClassBooking`: Catatan reservasi peserta pada jadwal sesi tertentu.

---

## 📄 Lisensi
Proyek ini dilisensikan di bawah [MIT License](LICENSE).
Dikembangkan untuk kebutuhan manajemen operasional klub kebugaran modern berstandar tinggi.
