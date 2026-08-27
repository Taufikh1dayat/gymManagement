import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { GymService } from '../../services/gym.service';
import { RefreshCw } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await GymService.getAdminDashboard();
      setData(res);
    } catch (err: any) {
      console.error('Failed to load admin stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <DashboardLayout
      title="Ringkasan Operasional & Keuangan"
      subtitle="Pantau jumlah member aktif, arus check-in, dan transaksi terkini secara real-time dari database."
    >
      <div className="space-y-8 max-w-7xl">
        {/* METRIK UTAMA */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-lg grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-800 text-sm">
          <div className="p-6">
            <div className="flex justify-between items-start">
              <span className="text-zinc-400 block text-xs font-semibold uppercase">TOTAL MEMBER</span>
              <button onClick={fetchStats} className="text-zinc-400 hover:text-white" title="Refresh">
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
            <span className="font-heading text-3xl sm:text-4xl font-bold text-white block mt-2">
              {data?.metrics?.totalMembers ?? 0}
            </span>
            <span className="text-emerald-400 text-xs block mt-1 font-semibold">Database Terhubung</span>
          </div>

          <div className="p-6">
            <span className="text-zinc-400 block text-xs font-semibold uppercase">MEMBERSHIP AKTIF</span>
            <span className="font-heading text-3xl sm:text-4xl font-bold text-white block mt-2">
              {data?.metrics?.activeMembers ?? 0}
            </span>
            <span className="text-zinc-300 text-xs block mt-1">
              {data?.metrics?.retentionRate ?? '0%'} Tingkat Keaktifan
            </span>
          </div>

          <div className="p-6">
            <span className="text-zinc-400 block text-xs font-semibold uppercase">CHECK-IN HARI INI</span>
            <span className="font-heading text-3xl sm:text-4xl font-bold text-gold-400 block mt-2">
              {data?.metrics?.todayCheckIns ?? 0}
            </span>
            <span className="text-zinc-300 text-xs block mt-1">Total Kunjungan Hari Ini</span>
          </div>

          <div className="p-6">
            <span className="text-zinc-400 block text-xs font-semibold uppercase">OMZET BULAN INI</span>
            <span className="font-heading text-2xl sm:text-3xl font-bold text-white block mt-2 truncate">
              {data?.metrics?.formattedMonthlyRevenue ?? 'Rp 0'}
            </span>
            <span className="text-emerald-400 text-xs block mt-1 font-semibold">Total Terbayar (PAID)</span>
          </div>
        </div>

        {/* TABEL PRIORITAS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Member Akan Kedaluwarsa */}
          <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-white">
                  Member Mendekati Jatuh Tempo (≤ 7 Hari)
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">Perlu tindak lanjut perpanjangan paket.</p>
              </div>
              <span className="text-xs font-bold text-gold-400 bg-gold-400/10 px-2.5 py-1 rounded">
                {data?.expiringMemberships?.length ?? 0} Member
              </span>
            </div>

            <div className="space-y-3 text-sm">
              {data?.expiringMemberships && data.expiringMemberships.length > 0 ? (
                data.expiringMemberships.map((item: any) => (
                  <div key={item.id} className="p-3.5 bg-zinc-950 border border-zinc-800 rounded-lg flex justify-between items-center">
                    <div>
                      <p className="font-bold text-white">{item.name}</p>
                      <p className="text-xs text-zinc-400">{item.planName} • Exp: {item.endDate}</p>
                    </div>
                    <span className="text-xs text-gold-400 font-semibold bg-gold-400/10 px-2 py-1 rounded">
                      {item.daysLeft}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-center py-6 text-zinc-500 text-sm">
                  Tidak ada member yang akan kedaluwarsa dalam 7 hari ke depan.
                </p>
              )}
            </div>
          </div>

          {/* Transaksi Terkini */}
          <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-white">
                  Transaksi Pembayaran Terkini
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">Pemasukan kas dan invoice live database.</p>
              </div>
              <span className="text-xs font-bold text-zinc-400">Live</span>
            </div>

            <div className="space-y-3 text-sm">
              {data?.recentPayments && data.recentPayments.length > 0 ? (
                data.recentPayments.map((pay: any) => (
                  <div key={pay.id} className="p-3.5 bg-zinc-950 border border-zinc-800 rounded-lg flex justify-between items-center">
                    <div>
                      <p className="font-bold text-white">{pay.member}</p>
                      <p className="text-xs text-zinc-400">INV-{pay.id.substring(0, 8).toUpperCase()} • {pay.method}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white">{pay.amount}</p>
                      <span className={`text-xs font-semibold ${pay.status === 'PAID' ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {pay.status === 'PAID' ? 'Lunas' : pay.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center py-6 text-zinc-500 text-sm">
                  Belum ada transaksi pembayaran tercatat.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* KETERISIAN KELAS */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-8 space-y-6">
          <div>
            <h3 className="font-heading text-2xl font-bold text-white">
              Tingkat Keterisian Kelas Kebugaran
            </h3>
            <p className="text-sm text-zinc-400 mt-1">Okupansi peserta terdaftar per program kelas.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            {data?.classOccupancy && data.classOccupancy.length > 0 ? (
              data.classOccupancy.map((cls: any) => (
                <div key={cls.id} className="p-6 border border-zinc-800 bg-zinc-950 rounded-lg space-y-1">
                  <span className="text-zinc-400 text-xs font-semibold uppercase">{cls.name}</span>
                  <p className="font-heading text-2xl font-bold text-white">{cls.percentage} Keterisian</p>
                  <p className="text-zinc-400 text-xs">Total {cls.booked} Peserta Terdaftar</p>
                </div>
              ))
            ) : (
              <p className="text-zinc-500 text-sm">Data okupansi kelas sedang dimuat...</p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
