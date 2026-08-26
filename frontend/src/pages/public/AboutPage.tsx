import React from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Target, HeartHandshake, Dumbbell } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-gold-400 selection:text-zinc-950">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="py-20 border-b border-zinc-800 bg-zinc-950">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white max-w-4xl leading-tight">
              Tentang Kinetic Athletic Club
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 max-w-3xl leading-relaxed">
              Kami didirikan dengan komitmen menghadirkan fasilitas olahraga berstandar tinggi, instruktur bersertifikasi, dan lingkungan latihan yang memotivasi target kebugaran Anda.
            </p>
          </div>
        </section>

        {/* Narrative & Photo */}
        <section className="border-b border-zinc-800">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 sm:p-14 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-zinc-800 bg-zinc-950 space-y-6">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                Fasilitas Latihan yang Dirancang untuk Hasil Nyata
              </h2>
              <div className="space-y-4 text-base text-zinc-300 leading-relaxed">
                <p>
                  Kinetic hadir untuk menjawab kebutuhan ruang latihan yang lengkap, higienis, dan nyaman. Kami mengombinasikan area angkat beban berstandar kompetisi, area kardio modern, dan zona pemulihan sauna & cold plunge.
                </p>
                <p>
                  Setiap kelas dan sesi latihan dibimbing oleh pelatih berpengalaman yang memastikan teknik Anda aman dan progresif.
                </p>
              </div>
            </div>

            <div className="aspect-[4/3] lg:aspect-auto min-h-[400px] relative bg-zinc-900">
              <img
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop"
                alt="Gym Architecture"
                className="w-full h-full object-cover filter grayscale contrast-125"
              />
            </div>
          </div>
        </section>

        {/* 3 Core Tenets */}
        <section className="py-20 border-b border-zinc-800 bg-zinc-900/40">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-heading text-3xl font-bold uppercase text-white">
                Nilai Utama Kami
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 border border-zinc-800 bg-zinc-900 rounded-lg space-y-3">
                <div className="w-12 h-12 bg-gold-400/10 text-gold-400 rounded-lg flex items-center justify-center font-bold">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">Sains & Teknik Tepat</h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Latihan terprogram berbasis biomekanik untuk memaksimalkan hasil dan mencegah risiko cedera.
                </p>
              </div>

              <div className="p-8 border border-zinc-800 bg-zinc-900 rounded-lg space-y-3">
                <div className="w-12 h-12 bg-gold-400/10 text-gold-400 rounded-lg flex items-center justify-center font-bold">
                  <Dumbbell className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">Peralatan Premium</h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Peralatan beban, barbel, dan mesin isolasi modern dari brand kebugaran terkemuka dunia.
                </p>
              </div>

              <div className="p-8 border border-zinc-800 bg-zinc-900 rounded-lg space-y-3">
                <div className="w-12 h-12 bg-gold-400/10 text-gold-400 rounded-lg flex items-center justify-center font-bold">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">Komunitas Suportif</h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Lingkungan gym yang ramah untuk semua tingkatan, dari pemula hingga atlet berpengalaman.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
