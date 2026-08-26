import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Check } from 'lucide-react';

export const PricingPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-gold-400 selection:text-zinc-950">
      <Navbar />

      <main className="flex-1 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mb-14">
            <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white">
              Paket Membership
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Pilihan paket fleksibel dan transparan tanpa biaya tersembunyi. Akses penuh ke seluruh fasilitas Kinetic.
            </p>
          </div>

          <div className="border border-zinc-800 divide-y divide-zinc-800 bg-zinc-900 rounded-lg overflow-hidden">
            {/* Daily Pass */}
            <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-zinc-800/40 transition">
              <div className="lg:col-span-4 space-y-1">
                <span className="text-xs font-bold text-gold-400 uppercase tracking-wider block">Single Pass</span>
                <h3 className="font-heading text-2xl font-bold text-white">Daily Pass</h3>
                <p className="text-sm text-zinc-400">Akses 1 hari penuh untuk sesi mandiri atau uji fasilitas gym.</p>
              </div>
              <div className="lg:col-span-4 space-y-2 text-sm text-zinc-300">
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses seluruh alat gym & area kardio</p>
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Loker harian & shower room</p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:justify-end items-start sm:items-center gap-4">
                <div className="text-left sm:text-right">
                  <span className="font-heading text-3xl font-bold text-white">Rp 50.000</span>
                  <span className="text-xs text-zinc-400 block mt-0.5">/ 1 hari</span>
                </div>
                <Link
                  to="/register"
                  className="px-6 py-3 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold transition"
                >
                  Pilih Daily
                </Link>
              </div>
            </div>

            {/* Monthly Bronze */}
            <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-zinc-800/40 transition">
              <div className="lg:col-span-4 space-y-1">
                <span className="text-xs font-bold text-gold-400 uppercase tracking-wider block">Paket 30 Hari</span>
                <h3 className="font-heading text-2xl font-bold text-white">Monthly Bronze</h3>
                <p className="text-sm text-zinc-400">Pilihan pas untuk mulai konsisten berolahraga.</p>
              </div>
              <div className="lg:col-span-4 space-y-2 text-sm text-zinc-300">
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses gym tanpa batas 30 hari</p>
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> 2x Sesi kelas grup per minggu</p>
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> 1x Analisis komposisi tubuh InBody</p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:justify-end items-start sm:items-center gap-4">
                <div className="text-left sm:text-right">
                  <span className="font-heading text-3xl font-bold text-white">Rp 350.000</span>
                  <span className="text-xs text-zinc-400 block mt-0.5">/ bulan</span>
                </div>
                <Link
                  to="/register"
                  className="px-6 py-3 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold transition"
                >
                  Pilih Bronze
                </Link>
              </div>
            </div>

            {/* Quarterly Silver (Primary) */}
            <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-zinc-900 border-l-4 border-l-gold-400">
              <div className="lg:col-span-4 space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">Paket 90 Hari</span>
                  <span className="bg-gold-400 text-zinc-950 px-2 py-0.5 text-xs font-bold rounded">Paling Diminati</span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-white mt-1">Quarterly Silver</h3>
                <p className="text-sm text-zinc-300">90 hari terfokus untuk perubahan fisik nyata.</p>
              </div>
              <div className="lg:col-span-4 space-y-2 text-sm text-zinc-200">
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses fasilitas gym 90 hari tanpa batas</p>
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses semua kelas studio tanpa batas</p>
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> 1x Sesi privat Personal Trainer</p>
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses fasilitas sauna & cold plunge</p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:justify-end items-start sm:items-center gap-4">
                <div className="text-left sm:text-right">
                  <span className="font-heading text-3xl font-bold text-white">Rp 900.000</span>
                  <span className="text-xs text-zinc-400 block mt-0.5">/ 3 bulan</span>
                </div>
                <Link
                  to="/register"
                  className="px-6 py-3.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 text-sm font-bold rounded-lg shadow-md shadow-gold-400/20 transition"
                >
                  Daftar Silver
                </Link>
              </div>
            </div>

            {/* Annual Gold */}
            <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-zinc-800/40 transition">
              <div className="lg:col-span-4 space-y-1">
                <span className="text-xs font-bold text-gold-400 uppercase tracking-wider block">Paket 1 Tahun</span>
                <h3 className="font-heading text-2xl font-bold text-white">Annual Gold VIP</h3>
                <p className="text-sm text-zinc-400">Keanggotaan eksklusif dengan nilai hemat tertinggi.</p>
              </div>
              <div className="lg:col-span-4 space-y-2 text-sm text-zinc-300">
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Akses gym 24/7 selama 365 hari</p>
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> 5x Sesi privat Personal Trainer</p>
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Loker pribadi & merchandise eksklusif</p>
                <p className="flex items-center"><Check className="h-4 w-4 text-gold-400 mr-2 flex-shrink-0" /> Bebas cuti membership (freeze) 45 hari</p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:justify-end items-start sm:items-center gap-4">
                <div className="text-left sm:text-right">
                  <span className="font-heading text-3xl font-bold text-white">Rp 3.200.000</span>
                  <span className="text-xs text-zinc-400 block mt-0.5">/ tahun</span>
                </div>
                <Link
                  to="/register"
                  className="px-6 py-3 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold transition"
                >
                  Daftar Gold VIP
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
