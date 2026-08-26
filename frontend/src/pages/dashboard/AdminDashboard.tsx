import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout
      title="Ringkasan Operasional & Keuangan"
      subtitle="Pantau jumlah member aktif, keterisian lantai gym, dan transaksi terkini secara real-time."
    >
      <div className="space-y-8 max-w-7xl">
        {/* METRIK UTAMA */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-lg grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-800 text-sm">
          <div className="p-6">
            <span className="text-zinc-400 block text-xs font-semibold uppercase">TOTAL MEMBER TERDAFTAR</span>
            <span className="font-heading text-3xl sm:text-4xl font-bold text-white block mt-2">1.248</span>
            <span className="text-emerald-400 text-xs block mt-1 font-semibold">+14 Member Baru Pekan Ini</span>
          </div>

          <div className="p-6">
            <span className="text-zinc-400 block text-xs font-semibold uppercase">MEMBERSHIP AKTIF</span>
            <span className="font-heading text-3xl sm:text-4xl font-bold text-white block mt-2">982</span>
            <span className="text-zinc-300 text-xs block mt-1">78,6% Tingkat Retensi</span>
          </div>

          <div className="p-6">
            <span className="text-zinc-400 block text-xs font-semibold uppercase">KETERISIAN LANTAI GYM</span>
            <span className="font-heading text-3xl sm:text-4xl font-bold text-orange-500 block mt-2">38%</span>
            <span className="text-zinc-300 text-xs block mt-1">76 Member Sedang Latihan</span>
          </div>

          <div className="p-6">
            <span className="text-zinc-400 block text-xs font-semibold uppercase">PENDAPATAN BULAN INI</span>
            <span className="font-heading text-3xl sm:text-4xl font-bold text-white block mt-2">Rp 64,5 Juta</span>
            <span className="text-emerald-400 text-xs block mt-1 font-semibold">+8,4% di Atas Target</span>
          </div>
        </div>

        {/* TABEL PRIORITAS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Member Akan Kedaluwarsa */}
          <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-white">
                  Member Mendekati Jatuh Tempo
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">Perlu tindak lanjut perpanjangan paket.</p>
              </div>
              <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded">4 Member</span>
            </div>

            <div className="space-y-3 text-sm">
              {[
                { name: 'Alexander Pratama', plan: 'Monthly Bronze', expires: '2 Hari Lagi (28 Feb)', status: 'Jadwal Telepon' },
                { name: 'Bambang Kusuma', plan: 'Quarterly Silver', expires: '4 Hari Lagi (02 Mar)', status: 'Email Terkirim' },
                { name: 'Dewi Lestari', plan: 'Annual Gold VIP', expires: '6 Hari Lagi (04 Mar)', status: 'Proses Perpanjang' },
                { name: 'Rian Saputra', plan: 'Daily Pass', expires: 'Habis Hari Ini', status: 'Pending' },
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 bg-zinc-950 border border-zinc-800 rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-bold text-white">{item.name}</p>
                    <p className="text-xs text-zinc-400">{item.plan} • {item.expires}</p>
                  </div>
                  <span className="text-xs text-orange-400 font-semibold">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Transaksi Terkini */}
          <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-white">
                  Transaksi Pembayaran Terkini
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">Pemasukan kas dan transfer hari ini.</p>
              </div>
              <span className="text-xs font-bold text-zinc-400">Hari Ini</span>
            </div>

            <div className="space-y-3 text-sm">
              {[
                { id: 'PAY-1049', member: 'Dewi Lestari', amount: 'Rp 3.200.000', method: 'Transfer Bank', status: 'Lunas' },
                { id: 'PAY-1048', member: 'Bambang Kusuma', amount: 'Rp 900.000', method: 'Kasir Gym', status: 'Lunas' },
                { id: 'PAY-1047', member: 'Andi Pratama', amount: 'Rp 350.000', method: 'Transfer Bank', status: 'Lunas' },
                { id: 'PAY-1046', member: 'Rian Saputra', amount: 'Rp 50.000', method: 'QRIS', status: 'Pending' },
              ].map((pay, idx) => (
                <div key={idx} className="p-3.5 bg-zinc-950 border border-zinc-800 rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-bold text-white">{pay.member}</p>
                    <p className="text-xs text-zinc-400">{pay.id} • {pay.method}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-white">{pay.amount}</p>
                    <span className={`text-xs font-semibold ${pay.status === 'Lunas' ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {pay.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* KETERISIAN KELAS MINGGUAN */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-8 space-y-6">
          <div>
            <h3 className="font-heading text-2xl font-bold text-white">
              Tingkat Keterisian Kelas Kebugaran
            </h3>
            <p className="text-sm text-zinc-400 mt-1">Rata-rata okupansi peserta per sesi kelas.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div className="p-6 border border-zinc-800 bg-zinc-950 rounded-lg space-y-1">
              <span className="text-zinc-400 text-xs font-semibold uppercase">Power Hypertrophy</span>
              <p className="font-heading text-2xl font-bold text-white">80% Keterisian</p>
              <p className="text-zinc-400 text-xs">Rata-rata 12 dari 15 Peserta</p>
            </div>

            <div className="p-6 border border-orange-500/50 bg-zinc-950 rounded-lg space-y-1">
              <span className="text-orange-400 text-xs font-semibold uppercase">Fat Burning HIIT</span>
              <p className="font-heading text-2xl font-bold text-orange-400">100% Penuh</p>
              <p className="text-zinc-300 text-xs">Konsisten 25 dari 25 Peserta</p>
            </div>

            <div className="p-6 border border-zinc-800 bg-zinc-950 rounded-lg space-y-1">
              <span className="text-zinc-400 text-xs font-semibold uppercase">Vinyasa Mobility Yoga</span>
              <p className="font-heading text-2xl font-bold text-white">70% Keterisian</p>
              <p className="text-zinc-400 text-xs">Rata-rata 14 dari 20 Peserta</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
