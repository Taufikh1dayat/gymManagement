import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import {
  Dumbbell,
  ArrowRight,
  Check,
  Award,
  Users,
  Flame,
  Clock,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<string>('ALL');

  const classes = [
    {
      id: '01',
      name: 'Power Hypertrophy & Strength',
      day: 'SENIN',
      time: '19:00 — 20:30 WIB',
      coach: 'Coach Budi Santoso',
      category: 'Angkat Beban',
      slotsTaken: 12,
      maxSlots: 15,
      level: 'Menengah / Lanjutan',
    },
    {
      id: '02',
      name: 'Fat Burning HIIT Interval',
      day: 'SELASA',
      time: '18:30 — 19:30 WIB',
      coach: 'Coach Denny Kurniawan',
      category: 'Kardio & Ketahanan',
      slotsTaken: 22,
      maxSlots: 25,
      level: 'Semua Level',
    },
    {
      id: '03',
      name: 'Vinyasa Flow & Mobility Yoga',
      day: 'RABU',
      time: '08:00 — 09:15 WIB',
      coach: 'Coach Siti Rahma',
      category: 'Kelenturan & Mobilitas',
      slotsTaken: 14,
      maxSlots: 20,
      level: 'Semua Level',
    },
    {
      id: '04',
      name: 'Olympic Barbell: Clean & Jerk',
      day: 'KAMIS',
      time: '18:00 — 19:15 WIB',
      coach: 'Coach Denny Kurniawan',
      category: 'Daya Ledak',
      slotsTaken: 8,
      maxSlots: 10,
      level: 'Lanjutan',
    },
    {
      id: '05',
      name: 'Saturday Team Conditioning',
      day: 'SABTU',
      time: '07:30 — 08:45 WIB',
      coach: 'Coach Budi & Denny',
      category: 'Komunitas & Stamina',
      slotsTaken: 25,
      maxSlots: 25,
      level: 'Semua Level',
    },
  ];

  const days = ['ALL', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'SABTU'];
  const filteredClasses = selectedDay === 'ALL'
    ? classes
    : classes.filter((c) => c.day === selectedDay);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-gold-400 selection:text-zinc-950">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative min-h-[85vh] flex items-center bg-zinc-950 border-b border-zinc-800 overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
              alt="Kinetic Gym"
              className="w-full h-full object-cover opacity-25 filter grayscale contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-20 w-full">
            <div className="max-w-3xl">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-300 text-sm font-semibold mb-6">
                <Sparkles className="h-4 w-4 text-gold-400" />
                <span>Pusat Kebugaran Premium & Performa Tinggi</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-white tracking-tight leading-tight">
                TRAIN HARD.<br />
                RECOVER WELL.<br />
                <span className="text-gold-400">REPEAT.</span>
              </h1>

              <p className="mt-6 text-base sm:text-xl text-zinc-300 leading-relaxed font-sans">
                Fasilitas gym modern berstandar internasional dengan pelatih profesional bersertifikasi, area angkat beban lengkap, dan fasilitas pemulihan sauna & cold plunge.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  to="/pricing"
                  className="px-8 py-4 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold text-base rounded-lg shadow-lg shadow-gold-400/20 transition flex items-center justify-center space-x-2"
                >
                  <span>Daftar Membership</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/classes"
                  className="px-8 py-4 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-base rounded-lg border border-zinc-700 transition flex items-center justify-center"
                >
                  Lihat Jadwal Kelas
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* METRICS BANNER */}
        <section className="border-b border-zinc-800 bg-zinc-900/60">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-zinc-800 text-center">
              <div className="pt-4 sm:pt-0">
                <p className="font-heading text-3xl sm:text-4xl font-bold text-white">4.200 m²</p>
                <p className="text-sm text-zinc-400 mt-1 font-medium">Area Latihan Lengkap</p>
              </div>
              <div className="pt-4 sm:pt-0">
                <p className="font-heading text-3xl sm:text-4xl font-bold text-white">20+ Trainer</p>
                <p className="text-sm text-zinc-400 mt-1 font-medium">Pelatih Bersertifikat</p>
              </div>
              <div className="pt-4 sm:pt-0">
                <p className="font-heading text-3xl sm:text-4xl font-bold text-white">50+ Kelas</p>
                <p className="text-sm text-zinc-400 mt-1 font-medium">Jadwal Kelas per Minggu</p>
              </div>
              <div className="pt-4 sm:pt-0">
                <p className="font-heading text-3xl sm:text-4xl font-bold text-gold-400">Sauna & Spa</p>
                <p className="text-sm text-zinc-400 mt-1 font-medium">Fasilitas Pemulihan Otot</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4 CORE PILLARS */}
        <section className="py-20 bg-zinc-950 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-white tracking-tight">
                Program & Fasilitas Unggulan
              </h2>
              <p className="mt-3 text-base text-zinc-400">
                Dirancang untuk membantu Anda mencapai target kebugaran secara aman, terukur, dan konsisten.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-zinc-900 rounded-lg border border-zinc-800 space-y-3">
                <div className="w-12 h-12 rounded-lg bg-gold-400/10 text-gold-400 flex items-center justify-center font-bold">
                  <Dumbbell className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">Angkat Beban & Rigs</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Peralatan barbel, pelat beban kompetisi, dan mesin isolasi otot terlengkap.
                </p>
              </div>

              <div className="p-6 bg-zinc-900 rounded-lg border border-zinc-800 space-y-3">
                <div className="w-12 h-12 rounded-lg bg-gold-400/10 text-gold-400 flex items-center justify-center font-bold">
                  <Flame className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">Kardio & HIIT</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Latihan interval pembakaran kalori dengan treadmill, ergometer, dan area sprint turf.
                </p>
              </div>

              <div className="p-6 bg-zinc-900 rounded-lg border border-zinc-800 space-y-3">
                <div className="w-12 h-12 rounded-lg bg-gold-400/10 text-gold-400 flex items-center justify-center font-bold">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">Personal Trainer</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Bimbingan privat dengan instruktur berpengalaman sesuai target fisik Anda.
                </p>
              </div>

              <div className="p-6 bg-zinc-900 rounded-lg border border-zinc-800 space-y-3">
                <div className="w-12 h-12 rounded-lg bg-gold-400/10 text-gold-400 flex items-center justify-center font-bold">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">Sauna & Recovery</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Sauna kering dan kolam pemulihan air dingin untuk meredakan pegal dan mempercepat relaksasi.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CLASS SCHEDULE SECTION */}
        <section className="py-20 bg-zinc-900/40 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-white tracking-tight">
                  Jadwal Kelas Kebugaran
                </h2>
                <p className="mt-2 text-base text-zinc-400">
                  Pilih hari untuk melihat kelas yang tersedia dan pesan tempat Anda.
                </p>
              </div>

              <Link
                to="/classes"
                className="text-sm font-semibold text-gold-400 hover:text-gold-300 flex items-center space-x-1"
              >
                <span>Lihat Seluruh Jadwal</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Filter Hari */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-3 mb-6">
              {days.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDay(d)}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition ${
                    selectedDay === d
                      ? 'bg-gold-400 text-zinc-950 font-bold shadow-md'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            {/* List Jadwal */}
            <div className="border border-zinc-800 divide-y divide-zinc-800 bg-zinc-900 rounded-lg overflow-hidden">
              {filteredClasses.map((item) => {
                const isFull = item.slotsTaken >= item.maxSlots;
                return (
                  <div
                    key={item.id}
                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-zinc-800/40 transition"
                  >
                    <div>
                      <div className="flex items-center space-x-3 text-xs font-semibold text-zinc-400 mb-1">
                        <span className="bg-gold-400/10 text-gold-400 border border-gold-400/20 px-2 py-0.5 rounded font-bold">
                          {item.day}
                        </span>
                        <span>{item.time}</span>
                        <span>•</span>
                        <span>{item.category}</span>
                      </div>

                      <h3 className="font-heading text-xl font-bold text-white">
                        {item.name}
                      </h3>

                      <p className="text-sm text-zinc-400 mt-1">
                        Instruktur: <strong className="text-zinc-200">{item.coach}</strong> ({item.level})
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-zinc-800">
                      <span className={`text-xs font-bold ${isFull ? 'text-zinc-500' : 'text-emerald-400'}`}>
                        {isFull ? 'Kelas Penuh' : `Tersedia (${item.slotsTaken}/${item.maxSlots} Peserta)`}
                      </span>

                      <Link
                        to="/login"
                        className={`px-5 py-2 text-xs font-bold rounded-lg transition ${
                          isFull
                            ? 'bg-zinc-800 text-zinc-500 pointer-events-none'
                            : 'bg-gold-400 hover:bg-gold-300 text-zinc-950 shadow-md'
                        }`}
                      >
                        {isFull ? 'Penuh' : 'Booking Kelas'}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TRAINERS SECTION */}
        <section className="py-20 bg-zinc-950 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-white tracking-tight">
                Personal Trainer Kami
              </h2>
              <p className="mt-3 text-base text-zinc-400">
                Pelatih berdedikasi membimbing teknik angkat yang tepat dan mencegah cedera.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Budi Santoso, CSCS',
                  role: 'Head Strength Coach',
                  spec: 'Hypertrophy & Powerlifting',
                  image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974&auto=format&fit=crop',
                  exp: '8+ Tahun Pengalaman',
                },
                {
                  name: 'Siti Rahma, RYT-500',
                  role: 'Yoga & Mobility Instructor',
                  spec: 'Vinyasa Yoga & Perbaikan Postur',
                  image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
                  exp: '6+ Tahun Pengalaman',
                },
                {
                  name: 'Denny Kurniawan, USAW',
                  role: 'HIIT & Conditioning Coach',
                  spec: 'Fat Loss & Daya Ledak Atletik',
                  image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop',
                  exp: '5+ Tahun Pengalaman',
                },
              ].map((coach, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/5] bg-zinc-950 overflow-hidden">
                      <img
                        src={coach.image}
                        alt={coach.name}
                        className="w-full h-full object-cover filter grayscale contrast-125 hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 space-y-2">
                      <span className="text-xs font-semibold text-gold-400 block">{coach.exp}</span>
                      <h3 className="font-heading text-2xl font-bold text-white">{coach.name}</h3>
                      <p className="text-sm font-medium text-zinc-300">{coach.role}</p>
                      <p className="text-xs text-zinc-400 pt-1">Spesialisasi: {coach.spec}</p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Link
                      to="/contact"
                      className="w-full block text-center py-2.5 bg-zinc-800 hover:bg-gold-400 hover:text-zinc-950 text-white text-sm font-semibold rounded-lg transition"
                    >
                      Konsultasi Latihan
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MEMBERSHIP PRICING */}
        <section className="py-20 bg-zinc-900/40 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-white tracking-tight">
                Pilihan Paket Membership
              </h2>
              <p className="mt-3 text-base text-zinc-400">
                Pilihan paket fleksibel tanpa biaya tersembunyi.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {/* Bronze */}
              <div className="p-8 bg-zinc-900 rounded-lg border border-zinc-800 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-white">Monthly Bronze</h3>
                  <p className="text-sm text-zinc-400 mt-1">Paket 30 hari untuk mulai rutin berolahraga.</p>
                  <div className="mt-4 pb-6 border-b border-zinc-800">
                    <span className="font-heading text-3xl sm:text-4xl font-bold text-white">Rp 350.000</span>
                    <span className="text-sm text-zinc-400 ml-2">/ bulan</span>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses fasilitas gym tanpa batas 30 hari</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> 2x Sesi kelas grup per minggu</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Loker harian & shower room</li>
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    to="/register"
                    className="w-full block text-center py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-lg transition text-sm"
                  >
                    Pilih Paket
                  </Link>
                </div>
              </div>

              {/* Silver (Popular) */}
              <div className="p-8 bg-zinc-900 rounded-lg border-2 border-gold-400 flex flex-col justify-between relative shadow-xl shadow-gold-400/10">
                <div className="absolute -top-3 right-6 bg-gold-400 text-zinc-950 px-3 py-0.5 text-xs font-bold rounded">
                  Paling Populer
                </div>

                <div>
                  <h3 className="font-heading text-2xl font-bold text-white">Quarterly Silver</h3>
                  <p className="text-sm text-zinc-400 mt-1">Paket 90 hari untuk hasil yang nyata.</p>
                  <div className="mt-4 pb-6 border-b border-zinc-800">
                    <span className="font-heading text-3xl sm:text-4xl font-bold text-white">Rp 900.000</span>
                    <span className="text-sm text-zinc-400 ml-2">/ 3 bulan</span>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-zinc-200">
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses fasilitas gym tanpa batas 90 hari</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses semua kelas grup tanpa batas</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> 1x Sesi privat dengan Personal Trainer</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses fasilitas sauna & cold plunge</li>
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    to="/register"
                    className="w-full block text-center py-3.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold rounded-lg shadow-md shadow-gold-400/20 transition text-sm"
                  >
                    Daftar Silver
                  </Link>
                </div>
              </div>

              {/* Gold */}
              <div className="p-8 bg-zinc-900 rounded-lg border border-zinc-800 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-white">Annual Gold VIP</h3>
                  <p className="text-sm text-zinc-400 mt-1">Paket 1 tahun dengan nilai hemat tertinggi.</p>
                  <div className="mt-4 pb-6 border-b border-zinc-800">
                    <span className="font-heading text-3xl sm:text-4xl font-bold text-white">Rp 3.200.000</span>
                    <span className="text-sm text-zinc-400 ml-2">/ tahun</span>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses gym 24/7 selama 365 hari</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> 5x Sesi privat Personal Trainer</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Loker pribadi & merchandise eksklusif</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Bebas cuti membership (freeze) 45 hari</li>
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    to="/register"
                    className="w-full block text-center py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-lg transition text-sm"
                  >
                    Pilih Paket
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="py-20 bg-zinc-950 text-center">
          <div className="max-w-4xl mx-auto px-6 sm:px-8">
            <h2 className="font-heading text-3xl sm:text-5xl font-bold uppercase text-white tracking-tight">
              Mulai Latihan Anda Hari Ini
            </h2>
            <p className="mt-4 text-base text-zinc-400 max-w-xl mx-auto">
              Daftar sekarang atau hubungi kami untuk menjadwalkan kunjungan gym dan konsultasi awal.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/pricing"
                className="px-8 py-4 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold text-base rounded-lg shadow-md shadow-gold-400/20 transition"
              >
                Pilih Paket Membership
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-base rounded-lg border border-zinc-700 transition"
              >
                Jadwalkan Kunjungan
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
