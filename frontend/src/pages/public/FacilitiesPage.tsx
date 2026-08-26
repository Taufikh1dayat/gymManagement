import React from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';

export const FacilitiesPage: React.FC = () => {
  const zones = [
    {
      index: '01',
      title: 'Olympic Lifting Decks & Barbell',
      specs: 'Platform angkat beban kayu ek, set pelat barbel bersertifikasi internasional, dan rack squat kokoh.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
    },
    {
      index: '02',
      title: 'Mesin Isolasi Beban & Cable System',
      specs: 'Mesin isolasi otot Hammer Strength, pulley ganda, dan dumbbell lengkap hingga 50 kg.',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop',
    },
    {
      index: '03',
      title: 'Area Kardio & Sprint Turf',
      specs: 'Lintasan lari dalam ruangan 30 meter, ergometer Concept2, Echo Bike, dan box plyometrics.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2070&auto=format&fit=crop',
    },
    {
      index: '04',
      title: 'Sauna Kering & Cold Plunge Spa',
      specs: 'Sauna kayu cedar Finlandia (85°C) dan bak rendam air dingin (4°C) untuk meredakan nyeri otot dan mempercepat relaksasi.',
      image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-gold-400 selection:text-zinc-950">
      <Navbar />

      <main className="flex-1 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mb-14">
            <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white">
              Fasilitas & Peralatan
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Area gym seluas 4.200 m² dengan peralatan lengkap, terawat, dan berstandar internasional untuk menunjang segala jenis latihan Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {zones.map((zone) => (
              <div
                key={zone.index}
                className="border border-zinc-800 bg-zinc-900 rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-[16/10] bg-zinc-950 overflow-hidden">
                  <img
                    src={zone.image}
                    alt={zone.title}
                    className="w-full h-full object-cover filter grayscale contrast-125"
                  />
                </div>

                <div className="p-8 space-y-2">
                  <h3 className="font-heading text-2xl font-bold text-white">
                    {zone.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                    {zone.specs}
                  </p>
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
