import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';

export const TrainersPage: React.FC = () => {
  const coaches = [
    {
      name: 'Budi Santoso, CSCS',
      role: 'Head Strength Coach & Director of Performance',
      cert: 'NSCA CSCS • Spesialis Biomekanik',
      experience: '8+ Tahun Pengalaman Melatih',
      image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974&auto=format&fit=crop',
      philosophy: '"Kekuatan otot yang terprogram dengan tepat adalah fondasi untuk kebugaran jangka panjang."',
      specialties: ['Program Hipertrofi', 'Mekanika Powerlifting', 'Pencegahan Cedera'],
    },
    {
      name: 'Siti Rahma, RYT-500',
      role: 'Master Yoga & Mobility Specialist',
      cert: 'Yoga Alliance E-RYT 500 • Spesialis Mobilitas',
      experience: '6+ Tahun Pengalaman',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
      philosophy: '"Mobilitas dan fleksibilitas memberikan kebebasan tubuh untuk bergerak tanpa rasa nyeri."',
      specialties: ['Perbaikan Postur', 'Dekompresi Tulang Belakang', 'Vinyasa Flow Yoga'],
    },
    {
      name: 'Denny Kurniawan, USAW',
      role: 'Olympic Lifting & Conditioning Coach',
      cert: 'USA Weightlifting Level 2 • NASM PES',
      experience: '5+ Tahun Pengalaman',
      image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop',
      philosophy: '"Daya ledak dan pembakaran lemak optimal tercapai saat teknik gerakan dieksekusi secara presisi."',
      specialties: ['Clean & Jerk / Snatch', 'HIIT Fat Loss', 'Kondisioning Kardio'],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-gold-400 selection:text-zinc-950">
      <Navbar />

      <main className="flex-1 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mb-14">
            <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white">
              Personal Trainer Kami
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Pelatih kami adalah praktisi kebugaran bersertifikasi resmi yang berdedikasi membimbing perkembangan fisik Anda secara terukur.
            </p>
          </div>

          <div className="space-y-8">
            {coaches.map((c, idx) => (
              <div
                key={idx}
                className="border border-zinc-800 bg-zinc-900 rounded-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8"
              >
                <div className="lg:col-span-4 aspect-[4/5] bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-full h-full object-cover filter grayscale contrast-125"
                  />
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <span className="text-xs font-bold text-gold-400 uppercase tracking-wider block">
                    {c.cert}
                  </span>
                  <h3 className="font-heading text-3xl font-bold text-white">
                    {c.name}
                  </h3>
                  <p className="text-sm font-semibold text-zinc-300">
                    {c.role} • {c.experience}
                  </p>

                  <blockquote className="p-4 border-l-2 border-gold-400 bg-zinc-950 rounded-r text-sm text-zinc-200 italic leading-relaxed">
                    {c.philosophy}
                  </blockquote>

                  <div className="space-y-2 pt-2">
                    <span className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">
                      Spesialisasi:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {c.specialties.map((spec, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-md text-xs text-zinc-300 font-medium"
                        >
                          ✓ {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-800">
                    <Link
                      to="/contact"
                      className="inline-block px-6 py-2.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 rounded-lg text-sm font-bold shadow-md transition"
                    >
                      Konsultasi Sesi Privat
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
