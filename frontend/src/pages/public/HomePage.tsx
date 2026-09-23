import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import {
  Dumbbell,
  ArrowUpRight,
  Check,
  Flame,
  Clock,
  ArrowRight,
  Shield,
  Activity,
  Droplets,
  Gauge,
  UserCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

export const HomePage: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<string>('ALL');

  const classes = [
    {
      id: '01',
      name: 'Power Hypertrophy & Strength',
      day: 'SENIN',
      time: '19:00 — 20:30 WIB',
      coach: 'Coach Budi Santoso',
      category: 'Kekuatan Inti',
      slotsTaken: 12,
      maxSlots: 15,
      level: 'Menengah / Lanjutan',
      specs: 'Squat, Bench Press, Barbell Row terprogram dengan micro-loading',
    },
    {
      id: '02',
      name: 'Fat Burning HIIT Interval',
      day: 'SELASA',
      time: '18:30 — 19:30 WIB',
      coach: 'Coach Denny Kurniawan',
      category: 'Kondisioning',
      slotsTaken: 22,
      maxSlots: 25,
      level: 'Semua Tingkat',
      specs: 'Sirkuit kardio ergometer dan plyometrics pemicu afterburn metabolisme',
    },
    {
      id: '03',
      name: 'Vinyasa Flow & Mobility Yoga',
      day: 'RABU',
      time: '08:00 — 09:15 WIB',
      coach: 'Coach Siti Rahma',
      category: 'Mobilitas',
      slotsTaken: 14,
      maxSlots: 20,
      level: 'Semua Tingkat',
      specs: 'Dekompresi tulang belakang, mobilitas sendi panggul & pernapasan ritmis',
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
      specs: 'Analisis kecepatan angkatan, posisi catching barbel, dan biomekanika ekstensi tripel',
    },
    {
      id: '05',
      name: 'Saturday Team Conditioning',
      day: 'SABTU',
      time: '07:30 — 08:45 WIB',
      coach: 'Coach Budi & Denny',
      category: 'Komunal',
      slotsTaken: 25,
      maxSlots: 25,
      level: 'Semua Tingkat',
      specs: 'Sesi latihan tim komunal di akhir pekan dengan target pembakaran lemak dan penguatan otot',
    },
  ];

  const days = ['ALL', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'SABTU'];
  const filteredClasses = selectedDay === 'ALL'
    ? classes
    : classes.filter((c) => c.day === selectedDay);

  const marqueeItems = [
    'OLYMPIC BARBELL DECKS',
    'FINNISH CEDAR SAUNA 85°C',
    '4°C COLD HYDROTHERAPY',
    'BIOMECHANICAL MOVEMENT SCREENING',
    'CONCEPT2 ERGOMETERS',
    'CONTRAST RECOVERY SUITE',
    'NSCA CSCS CERTIFIED COACHES',
    'HAMMER STRENGTH ISO-LATERAL',
    'INBODY COMPOSITION LAB',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-gold-400 selection:text-zinc-950 overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        {/* ========================================================================= */}
        {/* 1. HERO SECTION: EDITORIAL ATHLETIC LUXURY (NO AI SPARKLE BADGES)         */}
        {/* ========================================================================= */}
        <section className="relative min-h-[75vh] flex items-center bg-zinc-950 border-b border-zinc-900 overflow-hidden">
          {/* Background Photography with Architectural Vignette */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
              alt="Kinetic Training Ground"
              className="w-full h-full object-cover opacity-20 filter grayscale contrast-125 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/60"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-12 md:py-16 w-full mt-8 md:mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Headline Area (8 cols) */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-8 space-y-6"
              >
                {/* Technical Athletic Stamp */}
                <div className="inline-flex items-center space-x-3 text-[10px] sm:text-xs font-mono tracking-widest text-zinc-400 uppercase py-1 px-3 border border-zinc-800 bg-zinc-900/60 backdrop-blur-md rounded">
                  <span className="w-2 h-2 rounded-full bg-gold-400"></span>
                  <span className="text-zinc-200 font-bold">EST. 2026</span>
                  <span className="text-zinc-700">//</span>
                  <span>SUDIRMAN ATHLETIC CLUB</span>
                  <span className="text-zinc-700 hidden sm:inline">//</span>
                  <span className="text-gold-400 hidden sm:inline">PRIVATE PERFORMANCE ACCESS</span>
                </div>

                {/* Monumental Editorial Headline */}
                <h1 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tighter text-white leading-[0.95]">
                  THE ARCHITECTURE <br />
                  <span className="font-serif italic font-normal text-gold-400 tracking-normal text-3xl sm:text-5xl lg:text-6xl lowercase">
                    of
                  </span>{' '}
                  HUMAN <br />
                  PERFORMANCE<span className="text-gold-400">.</span>
                </h1>

                {/* Body Copy */}
                <p className="max-w-xl text-base sm:text-lg text-zinc-300 leading-relaxed font-sans">
                  Bukan sekadar ruang angkat beban biasa. Kinetic adalah suaka kebugaran presisi yang memadukan biomekanika atletik, platform kekuatan standar Olimpiade, dan fasilitas hidroterapi pemulihan seluler di pusat distrik Sudirman, Jakarta.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <Link
                    to="/pricing"
                    className="group relative inline-flex items-center justify-center space-x-2 px-8 py-4 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold text-base rounded shadow-xl shadow-gold-400/20 transition-all duration-200"
                  >
                    <span>Daftar Membership</span>
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <Link
                    to="/classes"
                    className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-zinc-900/80 hover:bg-zinc-800 text-white font-semibold text-base rounded border border-zinc-700 transition duration-200"
                  >
                    <span>Jadwal & Program Kelas</span>
                  </Link>
                </div>
              </motion.div>

              {/* Right Live Club Telemetry Card (4 cols) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-4"
              >
                <div className="border border-zinc-800 bg-zinc-900/80 backdrop-blur-xl p-6 sm:p-8 rounded-lg space-y-6 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/10 rounded-full blur-3xl pointer-events-none"></div>

                  <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
                    <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">
                      TELEMETRI CLUBHOUSE
                    </span>
                    <span className="flex items-center space-x-1.5 text-xs text-emerald-400 font-mono">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>LIVE</span>
                    </span>
                  </div>

                  <div className="space-y-4 font-mono text-sm">
                    <div>
                      <span className="text-xs text-zinc-300 block">KETERISIAN LANTAI GYM</span>
                      <div className="flex justify-between items-baseline mt-1">
                        <span className="text-2xl font-bold font-heading text-white">42% OKUPANSI</span>
                        <span className="text-xs text-emerald-400">Normal (Leluasa)</span>
                      </div>
                      <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2 overflow-hidden">
                        <div className="h-full bg-gold-400 w-[42%] rounded-full"></div>
                      </div>
                    </div>

                    <div className="border-t border-zinc-800 pt-3">
                      <span className="text-xs text-zinc-300 block">SUHU RECOVERY SUITE</span>
                      <div className="flex justify-between items-baseline mt-1">
                        <span className="text-white font-bold">Cedar Sauna: 85°C</span>
                        <span className="text-cyan-400">Cold Plunge: 4°C</span>
                      </div>
                    </div>

                    <div className="border-t border-zinc-800 pt-3">
                      <span className="text-xs text-zinc-300 block">SERTIFIKASI PELATIH</span>
                      <p className="text-xs text-zinc-300 mt-1 font-sans">
                        NSCA-CSCS • USA Weightlifting • NASM PES
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="block text-center py-2.5 bg-zinc-800/80 hover:bg-zinc-800 text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white border border-zinc-700 rounded transition"
                  >
                    Jadwalkan Kunjungan Clubhouse →
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. INFINITE EDITORIAL MARQUEE TICKER (KINETIC ENERGY)                    */}
        {/* ========================================================================= */}
        <div className="border-y border-zinc-800 bg-zinc-900/90 py-4 overflow-hidden relative select-none">
          <div className="animate-marquee whitespace-nowrap flex items-center space-x-8 text-xs font-mono tracking-[0.25em] text-zinc-300 uppercase">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={idx} className="flex items-center space-x-8 flex-shrink-0">
                <span>{item}</span>
                <span className="text-gold-400 text-base">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. ASYMMETRIC BENTO SHOWCASE (REPLACES 4 IDENTICAL BORING CARDS)           */}
        {/* ========================================================================= */}
        <section className="py-24 bg-zinc-950 border-b border-zinc-900 bg-noise">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold-400">
                  ZONA & DISIPLIN PERFORMA
                </span>
                <h2 className="font-heading font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
                  EKOSISTEM LATIHAN & PEMULIHAN
                </h2>
              </div>
              <p className="max-w-md text-sm text-zinc-400 leading-relaxed font-sans">
                Setiap inci area seluas 4.200 m² dirancang berdasarkan biomekanika olahraga elit, bukan sekadar menaruh tumpukan mesin tanpa kurasi.
              </p>
            </div>

            {/* Asymmetric Bento Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Bento 1: Large Olympic Lifting Hero Card (7 cols) */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="lg:col-span-7 border border-zinc-800 bg-zinc-900 rounded-lg p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between min-h-[420px]"
              >
                <div className="absolute inset-0 z-0">
                  <img
                    src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop"
                    alt="Olympic Lifting"
                    className="w-full h-full object-cover opacity-25 filter grayscale contrast-125 hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent"></div>
                </div>

                <div className="relative z-10 flex justify-between items-start">
                  <span className="text-xs font-mono text-zinc-300 font-bold bg-zinc-900/90 border border-zinc-800 px-3 py-1 rounded">
                    ZONA 01 // STRENGTH & RIGS
                  </span>
                  <span className="text-xs font-mono text-gold-400">PLATFORM ELEIKO & HAMMER</span>
                </div>

                <div className="relative z-10 space-y-3 pt-24">
                  <h3 className="font-heading font-black text-2xl sm:text-4xl uppercase text-white tracking-tight">
                    Olympic Lifting & Cable Systems
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed font-sans max-w-xl">
                    8 platform angkat beban kayu ek kompetisi, barbel berkalibrasi IWF, dan sistem kabel isolasi beban ganda Hammer Strength untuk adaptasi otot terprogram tanpa risiko cedera postural.
                  </p>
                </div>
              </motion.div>

              {/* Bento 2: Contrast Hydrotherapy & Spa (5 cols) */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="lg:col-span-5 border border-zinc-800 bg-zinc-900 rounded-lg p-8 sm:p-10 flex flex-col justify-between min-h-[420px] relative overflow-hidden"
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono text-zinc-300 font-bold bg-zinc-950 border border-zinc-800 px-3 py-1 rounded">
                    ZONA 02 // RECOVERY
                  </span>
                  <Droplets className="h-5 w-5 text-cyan-400" />
                </div>

                <div className="space-y-6 my-auto py-8">
                  <h3 className="font-heading font-black text-2xl sm:text-3xl uppercase text-white tracking-tight">
                    Thermoregulation & Cold Plunge
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-zinc-950 border border-zinc-800 rounded">
                      <span className="text-xs font-mono text-gold-400 block">CEDAR SAUNA</span>
                      <span className="font-heading font-black text-2xl text-white">85°C</span>
                      <span className="text-[11px] text-zinc-400 block mt-1">Vasodilatasi Pembuluh Darah</span>
                    </div>
                    <div className="p-4 bg-zinc-950 border border-zinc-800 rounded">
                      <span className="text-xs font-mono text-cyan-400 block">COLD PLUNGE</span>
                      <span className="font-heading font-black text-2xl text-white">4°C</span>
                      <span className="text-[11px] text-zinc-400 block mt-1">Reduksi Inflamasi Cepat</span>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Protokol kontras suhu teruji klinis untuk meredakan DOMS dan mengembalikan kesiapan sistem saraf pusat dalam 24 jam.
                  </p>
                </div>
              </motion.div>

              {/* Bento 3: Sprint Turf & Metabolic Conditioning (6 cols) */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="lg:col-span-6 border border-zinc-800 bg-zinc-900 rounded-lg p-8 space-y-4"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-zinc-300 font-bold bg-zinc-950 border border-zinc-800 px-3 py-1 rounded">
                    ZONA 03 // SPEED & SPRINT TURF
                  </span>
                  <Flame className="h-5 w-5 text-gold-400" />
                </div>
                <h3 className="font-heading font-black text-xl sm:text-2xl uppercase text-white">
                  30M Indoor Turf & Ergometer Lab
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Lintasan sprint bantalan ganda untuk sled push, Concept2 SkiErgs, Echo Bikes, dan box plyometrics untuk ketahanan kardiovaskular atletik tingkat tinggi.
                </p>
              </motion.div>

              {/* Bento 4: Biomechanical Screening & InBody (6 cols) */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="lg:col-span-6 border border-zinc-800 bg-zinc-900 rounded-lg p-8 space-y-4"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-zinc-300 font-bold bg-zinc-950 border border-zinc-800 px-3 py-1 rounded">
                    ZONA 04 // DIAGNOSTIK
                  </span>
                  <Activity className="h-5 w-5 text-emerald-400" />
                </div>
                <h3 className="font-heading font-black text-xl sm:text-2xl uppercase text-white">
                  InBody Multi-Frequency Body Analysis
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Evaluasi rasio massa otot skeletal, retensi cairan interseluler, dan simetri fungsional tubuh sebelum menyusun periodisasi latihan Anda.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. CLASS SCHEDULE SECTION (INTERACTIVE TABS & LIVE OCCUPANCY)            */}
        {/* ========================================================================= */}
        <section className="py-24 bg-zinc-900/40 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold-400">
                  AGENDA KELAS MINGGUAN
                </span>
                <h2 className="font-heading font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
                  JADWAL SESI & RESERVASI
                </h2>
              </div>

              <Link
                to="/classes"
                className="inline-flex items-center space-x-1 text-sm font-semibold text-gold-400 hover:text-gold-300 transition"
              >
                <span>Buka Jadwal Lengkap</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Filter Hari with Animated Pill */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-8 border-b border-zinc-800/80 scrollbar-none">
              {days.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDay(d)}
                  className={`relative px-5 py-2.5 text-xs font-mono font-bold tracking-wider rounded transition-colors ${
                    selectedDay === d
                      ? 'text-zinc-950 font-black'
                      : 'text-zinc-400 hover:text-white bg-zinc-900/60 border border-zinc-800'
                  }`}
                >
                  {selectedDay === d && (
                    <motion.div
                      layoutId="scheduleDayPill"
                      className="absolute inset-0 bg-gold-400 rounded shadow-md shadow-gold-400/20"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{d}</span>
                </button>
              ))}
            </div>

            {/* List Jadwal */}
            <div className="border border-zinc-800 divide-y divide-zinc-800 bg-zinc-900 rounded-lg overflow-hidden">
              {filteredClasses.map((item) => {
                const isFull = item.slotsTaken >= item.maxSlots;
                const capacityPercent = Math.round((item.slotsTaken / item.maxSlots) * 100);

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-zinc-800/30 transition-colors"
                  >
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex items-center space-x-3 text-xs font-mono text-zinc-400">
                        <span className="bg-gold-400/10 text-gold-400 border border-gold-400/30 px-2 py-0.5 rounded font-bold">
                          {item.day}
                        </span>
                        <span>{item.time}</span>
                        <span>•</span>
                        <span>{item.category}</span>
                        <span>•</span>
                        <span>{item.level}</span>
                      </div>

                      <h3 className="font-heading font-black text-xl sm:text-2xl uppercase text-white tracking-tight">
                        {item.name}
                      </h3>

                      <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                        {item.specs}
                      </p>

                      <p className="text-xs text-zinc-300 font-medium pt-1 font-mono">
                        INSTRUKTUR: <strong className="text-white">{item.coach}</strong>
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between lg:justify-center gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-zinc-800 min-w-[220px]">
                      <div className="w-full sm:w-auto text-left lg:text-right space-y-1">
                        <span className={`text-xs font-mono font-bold ${isFull ? 'text-zinc-500' : 'text-emerald-400'}`}>
                          {isFull ? 'KUOTA PENUH' : `${item.slotsTaken}/${item.maxSlots} PESERTA TERDAFTAR`}
                        </span>
                        <div className="w-full sm:w-36 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${isFull ? 'bg-zinc-600' : 'bg-gold-400'}`}
                            style={{ width: `${capacityPercent}%` }}
                          ></div>
                        </div>
                      </div>

                      <Link
                        to="/login"
                        className={`w-full sm:w-auto text-center px-6 py-2.5 text-xs font-mono uppercase tracking-wider font-bold rounded transition-all ${
                          isFull
                            ? 'bg-zinc-800 text-zinc-600 pointer-events-none'
                            : 'bg-gold-400 hover:bg-gold-300 text-zinc-950 shadow-md shadow-gold-400/20'
                        }`}
                      >
                        {isFull ? 'Penuh' : 'Booking Sesi'}
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. TRAINERS EDITORIAL SHOWCASE                                            */}
        {/* ========================================================================= */}
        <section className="py-24 bg-zinc-950 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="max-w-2xl mb-16 space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold-400">
                TIM KEPELATIHAN BERSERTIFIKASI
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
                INSTRUKTUR & PRAKTISI
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed font-sans pt-2">
                Bukan influencer media sosial. Pelatih kami adalah praktisi berlatar belakang biomekanik olahraga dan ilmu kekuatan yang diakui federasi internasional.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Budi Santoso, CSCS',
                  role: 'Head Strength Coach',
                  spec: 'Hypertrophy & Powerlifting Mechanics',
                  image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974&auto=format&fit=crop',
                  exp: '8+ TAHUN PENGALAMAN',
                  quote: 'Beban adalah alat ukur adaptasi saraf. Gerakan presisi menghasilkan kekuatan murni.',
                },
                {
                  name: 'Siti Rahma, RYT-500',
                  role: 'Master Yoga & Mobility Specialist',
                  spec: 'Spinal Decompression & Postural Alignment',
                  image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
                  exp: '6+ TAHUN PENGALAMAN',
                  quote: 'Kekuatan tanpa fleksibilitas sendi hanya akan mempercepat keausan biomekanik tubuh.',
                },
                {
                  name: 'Denny Kurniawan, USAW',
                  role: 'Olympic Lifting & Conditioning Coach',
                  spec: 'Clean & Jerk / Snatch & High-Intensity Fat Loss',
                  image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop',
                  exp: '5+ TAHUN PENGALAMAN',
                  quote: 'Daya ledak atletik bergantung pada timing transfer energi dari lantai ke pinggul.',
                },
              ].map((coach, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[4/5] bg-zinc-950 overflow-hidden relative">
                      <img
                        src={coach.image}
                        alt={coach.name}
                        className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 group-hover:filter-none transition-all duration-500"
                      />
                      <div className="absolute top-4 left-4 bg-zinc-950/80 backdrop-blur-md border border-zinc-800 px-2.5 py-1 rounded text-[10px] font-mono text-gold-400 font-bold">
                        {coach.exp}
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="font-heading font-black text-2xl uppercase text-white">
                        {coach.name}
                      </h3>
                      <p className="text-xs font-mono text-zinc-300 font-semibold uppercase">
                        {coach.role}
                      </p>
                      <p className="text-xs text-zinc-400 font-sans">
                        Spesialisasi: {coach.spec}
                      </p>
                      <blockquote className="text-xs text-zinc-300 italic border-l-2 border-gold-400/40 pl-3 py-1">
                        "{coach.quote}"
                      </blockquote>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Link
                      to="/contact"
                      className="w-full block text-center py-2.5 bg-zinc-800 hover:bg-gold-400 hover:text-zinc-950 text-white text-xs font-mono uppercase tracking-wider font-bold rounded transition duration-200"
                    >
                      Konsultasi Sesi Privat
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. LUXURY MEMBERSHIP MATRIX                                               */}
        {/* ========================================================================= */}
        <section className="py-24 bg-zinc-900/40 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="max-w-2xl mb-16 space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold-400">
                PAKET KEANGGOTAAN EKSKLUSIF
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
                PILIHAN MEMBERSHIP KINETIC
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed font-sans pt-2">
                Akses tanpa batasan, fasilitas handuk dan shower room higienis, serta transparansi penuh tanpa biaya tahunan tersembunyi.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {/* Bronze Tier */}
              <div className="p-8 bg-zinc-900 rounded-lg border border-zinc-800 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-zinc-300 uppercase tracking-widest block">
                    PAKET 30 HARI
                  </span>
                  <h3 className="font-heading font-black text-2xl uppercase text-white mt-1">
                    Monthly Bronze
                  </h3>
                  <div className="mt-4 pb-6 border-b border-zinc-800">
                    <span className="font-heading font-black text-4xl text-white">Rp 350.000</span>
                    <span className="text-xs font-mono text-zinc-400 ml-2">/ 30 HARI</span>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-xs font-sans text-zinc-300">
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses gym tanpa batas selama 30 hari</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> 2x Sesi kelas grup per minggu</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> 1x Uji komposisi tubuh InBody</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses loker harian & shower room</li>
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    to="/register"
                    className="w-full block text-center py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-mono uppercase tracking-wider text-xs font-bold rounded transition"
                  >
                    Pilih Paket Bronze
                  </Link>
                </div>
              </div>

              {/* Silver Tier (Primary Luxury Highlight) */}
              <div className="p-8 bg-zinc-900 rounded-lg border-2 border-gold-400 flex flex-col justify-between relative shadow-2xl shadow-gold-400/10">
                <div className="absolute -top-3.5 right-6 bg-gold-400 text-zinc-950 px-3 py-0.5 text-[10px] font-mono font-black uppercase tracking-wider rounded">
                  PALING BANYAK DIPILIH
                </div>

                <div>
                  <span className="text-xs font-mono text-gold-400 uppercase tracking-widest block font-bold">
                    PAKET 90 HARI
                  </span>
                  <h3 className="font-heading font-black text-2xl uppercase text-white mt-1">
                    Quarterly Silver
                  </h3>
                  <div className="mt-4 pb-6 border-b border-zinc-800">
                    <span className="font-heading font-black text-4xl text-white">Rp 900.000</span>
                    <span className="text-xs font-mono text-zinc-400 ml-2">/ 90 HARI</span>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-xs font-sans text-zinc-200">
                    <li className="flex items-center font-semibold text-white"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses fasilitas gym 90 hari tanpa batasan</li>
                    <li className="flex items-center font-semibold text-white"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses seluruh program kelas tanpa batas kuota mingguan</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> 1x Sesi privat Personal Trainer (Biomekanika Gerak)</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses tak terbatas ke Sauna Kering & Cold Plunge</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Kartu keanggotaan digital Kinetic Pass</li>
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    to="/register"
                    className="w-full block text-center py-3.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-mono uppercase tracking-wider text-xs font-black rounded shadow-lg shadow-gold-400/20 transition"
                  >
                    Daftar Quarterly Silver
                  </Link>
                </div>
              </div>

              {/* Gold Tier */}
              <div className="p-8 bg-zinc-900 rounded-lg border border-zinc-800 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-zinc-300 uppercase tracking-widest block">
                    PAKET 365 HARI
                  </span>
                  <h3 className="font-heading font-black text-2xl uppercase text-white mt-1">
                    Annual Gold VIP
                  </h3>
                  <div className="mt-4 pb-6 border-b border-zinc-800">
                    <span className="font-heading font-black text-4xl text-white">Rp 3.200.000</span>
                    <span className="text-xs font-mono text-zinc-400 ml-2">/ TAHUN</span>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-xs font-sans text-zinc-300">
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses gym 24/7 selama 365 hari penuh</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> 5x Sesi privat komprehensif Personal Trainer</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Loker pribadi permanen & merchandise eksklusif</li>
                    <li className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Fasilitas cuti keanggotaan (freeze) hingga 45 hari</li>
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    to="/register"
                    className="w-full block text-center py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-mono uppercase tracking-wider text-xs font-bold rounded transition"
                  >
                    Pilih Paket Gold VIP
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 7. ATHLETIC MANIFESTO CALL-TO-ACTION                                      */}
        {/* ========================================================================= */}
        <section className="py-28 bg-zinc-950 text-center relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-8 relative z-10">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-gold-400 uppercase">
              MULAI TRANSFORMASI FISIK ANDA
            </span>

            <h2 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl uppercase text-white tracking-tighter leading-none">
              DEDIKASI. TEKNIK. HASIL NYATA.
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed font-sans">
              Daftar hari ini untuk mendapatkan kartu akses digital Anda, atau hubungi resepsionis kami untuk uji coba fasilitas clubhouse.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/pricing"
                className="px-8 py-4 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-mono uppercase tracking-wider font-bold text-xs rounded shadow-lg shadow-gold-400/20 transition"
              >
                Pilih Paket Membership
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-zinc-900 hover:bg-zinc-800 text-white font-mono uppercase tracking-wider font-bold text-xs rounded border border-zinc-700 transition"
              >
                Jadwalkan Kunjungan Clubhouse
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
