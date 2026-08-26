import React from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { ArrowRight, CheckCircle, Flame, Calendar } from 'lucide-react';

export const MemberDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout
      title="Kartu Member & Sesi Latihan"
      subtitle="Informasi status keanggotaan, jadwal kelas yang diikuti, dan riwayat absensi Anda."
    >
      <div className="space-y-8 max-w-7xl">
        {/* TOP ROW: KARTU DIGITAL & STATS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Kartu Member Digital */}
          <div className="lg:col-span-7 border-2 border-gold-400 rounded-lg p-8 bg-zinc-900 flex flex-col justify-between relative shadow-xl shadow-gold-400/10">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-gold-400 uppercase tracking-wider block">
                  KARTU AKSES GYM DIGITAL
                </span>
                <h2 className="font-heading text-3xl font-bold uppercase text-white mt-1">
                  Monthly Bronze Pass
                </h2>
                <p className="text-sm text-zinc-300 mt-1">
                  Nama Member: <strong className="text-white">{user?.member?.fullName || user?.email.split('@')[0]}</strong>
                </p>
              </div>

              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase rounded">
                Aktif
              </span>
            </div>

            {/* Scan ID & Masa Berlaku */}
            <div className="my-8 py-5 border-y border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-zinc-400 block font-medium">KODE BARCODE SCAN</span>
                <span className="font-mono text-2xl font-bold text-white tracking-wider">
                  KNT-9082-4112
                </span>
              </div>

              <div className="text-left sm:text-right space-y-1">
                <span className="text-xs text-zinc-400 block font-medium">BERLAKU HINGGA</span>
                <span className="text-white font-bold text-base">28 Maret 2026</span>
                <span className="text-gold-400 block text-xs font-bold">(Sisa 24 Hari Lagi)</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
              <span className="text-zinc-300">
                Absensi Terakhir: <strong className="text-white">Hari ini, 16:40 WIB</strong>
              </span>

              <Link
                to="/pricing"
                className="px-5 py-2.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold rounded-lg shadow transition text-center"
              >
                Perpanjang / Upgrade Paket
              </Link>
            </div>
          </div>

          {/* Ringkasan Performa */}
          <div className="lg:col-span-5 border border-zinc-800 p-8 bg-zinc-900 rounded-lg flex flex-col justify-between space-y-6">
            <span className="text-sm font-bold text-gold-400 uppercase tracking-wider block">
              Aktivitas Latihan Bulan Ini
            </span>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-baseline border-b border-zinc-800 pb-3">
                <span className="text-zinc-300">Total Kunjungan Gym</span>
                <span className="font-heading text-2xl font-bold text-white">14 Kali</span>
              </div>

              <div className="flex justify-between items-baseline border-b border-zinc-800 pb-3">
                <span className="text-zinc-300">Kelas yang Diikuti</span>
                <span className="font-heading text-2xl font-bold text-white">3 Sesi</span>
              </div>

              <div className="flex justify-between items-baseline">
                <span className="text-zinc-300">Rutin Latihan Beruntun</span>
                <span className="font-heading text-2xl font-bold text-gold-400">4 Hari Beruntun 🔥</span>
              </div>
            </div>

            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-400 leading-relaxed">
              Tips pemulihan hari ini: Luangkan 15 menit di Sauna Kering & 3 menit di Cold Plunge setelah sesi angkat beban.
            </div>
          </div>
        </div>

        {/* KELAS YANG SUDAH DIBOOKING */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-heading text-2xl font-bold text-white">
                Kelas yang Terdaftar
              </h3>
              <p className="text-sm text-zinc-400 mt-1">Jadwal sesi latihan terkonfirmasi yang akan Anda hadiri.</p>
            </div>

            <Link
              to="/classes"
              className="text-sm font-semibold text-gold-400 hover:text-gold-300 flex items-center space-x-1"
            >
              <span>Booking Kelas Lain</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="border border-zinc-800 rounded-lg overflow-hidden divide-y divide-zinc-800 bg-zinc-950">
            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-3 text-xs font-semibold text-zinc-400">
                  <span className="bg-gold-400/10 text-gold-400 border border-gold-400/20 px-2 py-0.5 rounded font-bold">SENIN</span>
                  <span>•</span>
                  <span>19:00 — 20:30 WIB</span>
                  <span>•</span>
                  <span>Studio Utama (Lantai 2)</span>
                </div>
                <h4 className="font-heading text-xl font-bold text-white">
                  Power Hypertrophy & Strength
                </h4>
                <p className="text-sm text-zinc-400">
                  Instruktur: Coach Budi Santoso
                </p>
              </div>

              <div>
                <span className="px-3.5 py-1.5 text-xs font-bold text-emerald-400 border border-emerald-500/30 bg-emerald-500/10 rounded-lg">
                  Terkonfirmasi
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIWAYAT PEMBAYARAN */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-8 space-y-6">
          <div>
            <h3 className="font-heading text-2xl font-bold text-white">
              Riwayat Pembayaran & Invoice
            </h3>
            <p className="text-sm text-zinc-400 mt-1">Daftar transaksi pembayaran membership Anda.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-800 text-zinc-400 font-semibold">
                <tr>
                  <th className="pb-3">No. Invoice</th>
                  <th className="pb-3">Keterangan</th>
                  <th className="pb-3">Tanggal</th>
                  <th className="pb-3">Metode</th>
                  <th className="pb-3 text-right">Nominal</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                <tr>
                  <td className="py-4 font-bold text-white">INV-2026-0047</td>
                  <td className="py-4">Membership Monthly Bronze (30 Hari)</td>
                  <td className="py-4 text-zinc-400">26 Feb 2026</td>
                  <td className="py-4 text-zinc-400">Transfer Bank</td>
                  <td className="py-4 font-bold text-white text-right">Rp 350.000</td>
                  <td className="py-4 text-right">
                    <span className="text-emerald-400 font-bold">Lunas</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
