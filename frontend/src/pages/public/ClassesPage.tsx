import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';

export const ClassesPage: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<string>('ALL');

  const classes = [
    {
      id: '01',
      name: 'Power Hypertrophy & Strength',
      day: 'SENIN',
      time: '19:00 — 20:30 WIB',
      coach: 'Coach Budi Santoso',
      location: 'Studio Utama (Lantai 2)',
      slotsTaken: 12,
      maxSlots: 15,
      level: 'Menengah / Lanjutan',
      desc: 'Latihan angkat beban terstruktur (Squat, Bench Press, Barbell Row) untuk membangun massa otot dan kekuatan inti.',
    },
    {
      id: '02',
      name: 'Fat Burning HIIT Interval',
      day: 'SELASA',
      time: '18:30 — 19:30 WIB',
      coach: 'Coach Denny Kurniawan',
      location: 'Studio Kardio & Turf',
      slotsTaken: 22,
      maxSlots: 25,
      level: 'Semua Level',
      desc: 'Sirkuit kardio intensitas tinggi yang terbukti membakar kalori maksimal dan memacu daya tahan tubuh.',
    },
    {
      id: '03',
      name: 'Vinyasa Flow & Mobility Yoga',
      day: 'RABU',
      time: '08:00 — 09:15 WIB',
      coach: 'Coach Siti Rahma',
      location: 'Studio Yoga (Lantai 3)',
      slotsTaken: 14,
      maxSlots: 20,
      level: 'Semua Level',
      desc: 'Kombinasi fleksibilitas, pernapasan, dan mobilitas sendi untuk meredakan kekakuan otot dan stres.',
    },
    {
      id: '04',
      name: 'Olympic Weightlifting: Clean & Jerk',
      day: 'KAMIS',
      time: '18:00 — 19:15 WIB',
      coach: 'Coach Denny Kurniawan',
      location: 'Olympic Barbell Deck',
      slotsTaken: 8,
      maxSlots: 10,
      level: 'Lanjutan',
      desc: 'Bedah teknik angkatan Clean & Jerk untuk meningkatkan daya ledak, koordinasi, dan kecepatan gerak.',
    },
    {
      id: '05',
      name: 'Cardio Plyometrics Workout',
      day: 'JUMAT',
      time: '19:00 — 20:00 WIB',
      coach: 'Coach Budi Santoso',
      location: 'Studio Kardio & Turf',
      slotsTaken: 18,
      maxSlots: 25,
      level: 'Menengah',
      desc: 'Kombinasi ergometer, sprint turf, dan plyometrics untuk ketahanan fisik optimal.',
    },
    {
      id: '06',
      name: 'Saturday Team Endurance',
      day: 'SABTU',
      time: '07:30 — 08:45 WIB',
      coach: 'Coach Budi & Denny',
      location: 'Studio Utama',
      slotsTaken: 25,
      maxSlots: 25,
      level: 'Semua Level',
      desc: 'Sesi latihan tim komunal di akhir pekan dengan target pembakaran lemak dan penguatan otot.',
    },
  ];

  const days = ['ALL', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'];

  const filteredClasses = selectedDay === 'ALL'
    ? classes
    : classes.filter((c) => c.day === selectedDay);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-gold-400 selection:text-zinc-950">
      <Navbar />

      <main className="flex-1 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mb-12">
            <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white">
              Jadwal & Program Kelas
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Semua kelas dipimpin oleh pelatih berpengalaman dengan kapasitas peserta terkontrol untuk menjaga kenyamanan latihan.
            </p>
          </div>

          {/* Day Filters */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-8 border-b border-zinc-800 text-sm">
            {days.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDay(d)}
                className={`px-4 py-2 font-semibold rounded-lg transition ${
                  selectedDay === d
                    ? 'bg-gold-400 text-zinc-950 font-bold shadow-md'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          {/* Schedule List */}
          <div className="border border-zinc-800 divide-y divide-zinc-800 bg-zinc-900 rounded-lg overflow-hidden">
            {filteredClasses.map((item) => {
              const isFull = item.slotsTaken >= item.maxSlots;
              return (
                <div
                  key={item.id}
                  className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-zinc-800/40 transition"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center space-x-3 text-xs font-semibold text-zinc-400">
                      <span className="bg-gold-400/10 text-gold-400 border border-gold-400/20 px-2 py-0.5 rounded font-bold">
                        {item.day}
                      </span>
                      <span>{item.time}</span>
                      <span>•</span>
                      <span>{item.level}</span>
                    </div>

                    <h3 className="font-heading text-2xl font-bold text-white">
                      {item.name}
                    </h3>

                    <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                      {item.desc}
                    </p>

                    <p className="text-xs text-zinc-400 pt-1 font-medium">
                      Pelatih: <strong className="text-zinc-200">{item.coach}</strong> | Lokasi: {item.location}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between lg:justify-center gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-zinc-800">
                    <span className={`text-xs font-bold ${isFull ? 'text-zinc-500' : 'text-emerald-400'}`}>
                      {isFull ? 'Kelas Penuh' : `Kapasitas: ${item.slotsTaken}/${item.maxSlots} Peserta`}
                    </span>

                    <Link
                      to="/login"
                      className={`px-6 py-2.5 rounded-lg text-sm font-bold transition ${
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
      </main>

      <Footer />
    </div>
  );
};
