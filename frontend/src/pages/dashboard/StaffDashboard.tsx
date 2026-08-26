import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';

export const StaffDashboard: React.FC = () => {
  const [memberIdQuery, setMemberIdQuery] = useState('');
  const [checkInResult, setCheckInResult] = useState<{ success: boolean; message: string; member?: any } | null>(null);

  const handleCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberIdQuery.trim()) return;

    if (memberIdQuery.toLowerCase().includes('expired')) {
      setCheckInResult({
        success: false,
        message: 'MEMBERSHIP EXPIRED. Member perlu melakukan perpanjangan paket terlebih dahulu.',
      });
    } else {
      setCheckInResult({
        success: true,
        message: 'ABSENSI BERHASIL. AKSES MASUK DIIZINKAN.',
        member: {
          name: 'Andi Pratama',
          id: 'KNT-9082-4112',
          plan: 'Monthly Bronze (Aktif)',
          expiresIn: 'Sisa 24 Hari',
          time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        },
      });
    }
  };

  return (
    <DashboardLayout
      title="Terminal Absensi & Resepsionis"
      subtitle="Validasi cepat kartu akses member dan pantau arus kehadiran di lantai gym."
    >
      <div className="space-y-8 max-w-5xl">
        {/* SCANNER TERMINAL */}
        <div className="border-2 border-orange-500 rounded-lg p-8 bg-zinc-900 shadow-xl shadow-orange-500/10 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-white">
                Check-in Kehadiran Member
              </h2>
              <p className="text-sm text-zinc-400 mt-0.5">Scan kode barcode atau masukkan email member.</p>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded">
              Scanner Siap
            </span>
          </div>

          <form onSubmit={handleCheckIn} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={memberIdQuery}
              onChange={(e) => setMemberIdQuery(e.target.value)}
              placeholder="Contoh: member@gym.com atau Scan Barcode ID..."
              className="flex-1 bg-zinc-950 border border-zinc-700 px-4 py-3.5 text-sm text-white rounded-lg focus:outline-none focus:border-orange-500 transition placeholder-zinc-500"
            />
            <button
              type="submit"
              className="px-8 py-3.5 bg-orange-600 hover:bg-orange-500 text-white text-sm font-bold rounded-lg shadow transition"
            >
              Verifikasi Masuk
            </button>
          </form>

          {/* Validation Result */}
          {checkInResult && (
            <div className={`p-6 border rounded-lg text-sm space-y-3 ${
              checkInResult.success
                ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300'
                : 'border-red-500/40 bg-red-950/30 text-red-300'
            }`}>
              <div className="flex justify-between items-center font-bold">
                <span>{checkInResult.message}</span>
                {checkInResult.member && <span>Jam: {checkInResult.member.time} WIB</span>}
              </div>

              {checkInResult.member && (
                <div className="pt-3 border-t border-emerald-500/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-zinc-200">
                  <div>
                    <span className="text-zinc-400 block font-medium">NAMA MEMBER</span>
                    <strong className="text-white text-sm">{checkInResult.member.name}</strong>
                  </div>
                  <div>
                    <span className="text-zinc-400 block font-medium">PAKET MEMBERSHIP</span>
                    <strong className="text-white">{checkInResult.member.plan}</strong>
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
            <span className="text-sm text-zinc-400 font-semibold">Total: 146 Kunjungan Hari Ini</span>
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
                {[
                  { time: '16:40 WIB', name: 'Andi Pratama', tier: 'Monthly Bronze', status: 'Diberikan Akses' },
                  { time: '15:20 WIB', name: 'Bambang Kusuma', tier: 'Quarterly Silver', status: 'Diberikan Akses' },
                  { time: '14:05 WIB', name: 'Dewi Lestari', tier: 'Annual Gold VIP', status: 'Diberikan Akses' },
                  { time: '11:30 WIB', name: 'Rina Sasmita', tier: 'Monthly Bronze', status: 'Diberikan Akses' },
                  { time: '09:15 WIB', name: 'Kevin Sanjaya', tier: 'Quarterly Silver', status: 'Diberikan Akses' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-zinc-800/40">
                    <td className="py-4 text-zinc-400">{row.time}</td>
                    <td className="py-4 font-bold text-white">{row.name}</td>
                    <td className="py-4">{row.tier}</td>
                    <td className="py-4 text-right">
                      <span className="text-emerald-400 font-semibold">✓ {row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
