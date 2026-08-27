import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { GymService } from '../../services/gym.service';
import { RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';

export const StaffDashboard: React.FC = () => {
  const [memberIdQuery, setMemberIdQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [attendances, setAttendances] = useState<any[]>([]);
  const [loadingTable, setLoadingTable] = useState(false);
  const [checkInResult, setCheckInResult] = useState<{
    success: boolean;
    message: string;
    member?: any;
  } | null>(null);

  const fetchTodayAttendances = async () => {
    try {
      setLoadingTable(true);
      const data = await GymService.getTodayAttendance();
      setAttendances(data);
    } catch (err: any) {
      console.error('Failed to load today attendances:', err);
    } finally {
      setLoadingTable(false);
    }
  };

  useEffect(() => {
    fetchTodayAttendances();
  }, []);

  const handleCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberIdQuery.trim()) return;

    try {
      setLoading(true);
      setCheckInResult(null);
      const res = await GymService.checkIn(memberIdQuery.trim());
      setCheckInResult({
        success: true,
        message: res.message || 'ABSENSI BERHASIL. AKSES MASUK DIIZINKAN.',
        member: res.data?.member,
      });
      setMemberIdQuery('');
      await fetchTodayAttendances();
    } catch (err: any) {
      setCheckInResult({
        success: false,
        message: err.response?.data?.message || 'Gagal memverifikasi member. Pastikan ID atau email valid dan membership aktif.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout
      title="Terminal Absensi & Resepsionis"
      subtitle="Validasi cepat kartu akses member dan pantau arus kehadiran di lantai gym secara real-time."
    >
      <div className="space-y-8 max-w-5xl">
        {/* SCANNER TERMINAL */}
        <div className="border-2 border-gold-400 rounded-lg p-8 bg-zinc-900 shadow-xl shadow-gold-400/10 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-white">
                Check-in Kehadiran Member
              </h2>
              <p className="text-sm text-zinc-400 mt-0.5">
                Scan kode barcode atau masukkan email/ID member.
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded">
              Scanner Aktif Live
            </span>
          </div>

          <form onSubmit={handleCheckIn} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              required
              value={memberIdQuery}
              onChange={(e) => setMemberIdQuery(e.target.value)}
              placeholder="Masukkan email (contoh: member@gym.com) atau scan UUID..."
              className="flex-1 bg-zinc-950 border border-zinc-700 px-4 py-3.5 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition placeholder-zinc-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 text-sm font-bold rounded-lg shadow transition disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <span>{loading ? 'Memvalidasi...' : 'Verifikasi Masuk'}</span>
            </button>
          </form>

          {/* Quick Demo Fill Buttons */}
          <div className="flex items-center space-x-2 text-xs text-zinc-400 pt-1">
            <span>Uji Coba Cepat:</span>
            <button
              type="button"
              onClick={() => setMemberIdQuery('member@gym.com')}
              className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-gold-300 font-semibold"
            >
              Member Aktif (member@gym.com)
            </button>
          </div>

          {/* Validation Result */}
          {checkInResult && (
            <div className={`p-6 border rounded-lg text-sm space-y-3 ${
              checkInResult.success
                ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300'
                : 'border-red-500/40 bg-red-950/30 text-red-300'
            }`}>
              <div className="flex items-start justify-between gap-4 font-bold">
                <div className="flex items-center space-x-2">
                  {checkInResult.success ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                  )}
                  <span>{checkInResult.message}</span>
                </div>
                {checkInResult.member && (
                  <span className="text-xs text-zinc-300 font-mono">
                    Waktu: {checkInResult.member.checkInTime}
                  </span>
                )}
              </div>

              {checkInResult.member && (
                <div className="pt-3 border-t border-emerald-500/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-zinc-200">
                  <div>
                    <span className="text-zinc-400 block font-medium">NAMA MEMBER</span>
                    <strong className="text-white text-sm">{checkInResult.member.fullName}</strong>
                  </div>
                  <div>
                    <span className="text-zinc-400 block font-medium">PAKET MEMBERSHIP</span>
                    <strong className="text-white">{checkInResult.member.planName}</strong>
                  </div>
                  <div>
                    <span className="text-zinc-400 block font-medium">MASA BERLAKU</span>
                    <strong className="text-emerald-400">{checkInResult.member.expiresIn}</strong>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RECENT CHECK-INS */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-8 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-heading text-2xl font-bold text-white">
                Daftar Kehadiran Hari Ini
              </h3>
              <p className="text-sm text-zinc-400 mt-0.5">Catatan waktu check-in member di pintu masuk.</p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gold-400 font-bold">
                Total: {attendances.length} Kunjungan Hari Ini
              </span>
              <button
                onClick={fetchTodayAttendances}
                className="text-zinc-400 hover:text-white p-1"
                title="Refresh Table"
              >
                <RefreshCw className={`h-4 w-4 ${loadingTable ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-800 text-zinc-400 font-semibold">
                <tr>
                  <th className="pb-3">Waktu</th>
                  <th className="pb-3">Nama Member</th>
                  <th className="pb-3">Paket</th>
                  <th className="pb-3 text-right">Status Akses</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                {attendances.length > 0 ? (
                  attendances.map((att: any) => (
                    <tr key={att.id} className="hover:bg-zinc-800/40">
                      <td className="py-4 text-zinc-400">
                        {new Date(att.checkInTime).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
                      </td>
                      <td className="py-4 font-bold text-white">
                        {att.member?.fullName}
                        <span className="block text-xs font-normal text-zinc-400">
                          {att.member?.user?.email}
                        </span>
                      </td>
                      <td className="py-4">
                        {att.member?.memberships?.[0]?.plan?.name || att.notes || 'Member'}
                      </td>
                      <td className="py-4 text-right">
                        <span className="text-emerald-400 font-semibold">✓ Diizinkan</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-zinc-500">
                      Belum ada member yang check-in hari ini.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
