import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { GymService } from '../../services/gym.service';
import { RefreshCw } from 'lucide-react';

export const TrainerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [markingId, setMarkingId] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await GymService.getTrainerDashboard();
      setData(res);
    } catch (err: any) {
      console.error('Failed to load trainer stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);


  const handleMarkAttended = async (bookingId: string) => {
    try {
      setMarkingId(bookingId);
      await GymService.markBookingAttended(bookingId);
      setMessage('Kehadiran peserta berhasil dikonfirmasi');
      await fetchStats();
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Gagal menandai kehadiran');
    } finally {
      setMarkingId(null);
    }
  };
  const trainer = data?.trainer;
  const schedules = data?.schedules || [];

  return (
    <DashboardLayout
      title="Jadwal Melatih & Daftar Peserta"
      subtitle="Pantau agenda sesi kelas, kuota yang terisi, dan daftar nama peserta secara real-time."
    >
      <div className="space-y-8 max-w-6xl">
        {message && <div className="p-3 rounded border border-gold-400/40 bg-gold-400/10 text-gold-300 text-sm">{message}</div>}
        {/* BANNER UTAMA */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="text-xs text-zinc-500 font-medium block mb-1">
              Pelatih {trainer?.specialization || user?.trainer?.specialization || 'STRENGTH & BIOMECHANICS'}
            </span>
            <h2 className="font-heading text-3xl font-semibold text-white">
              Coach {trainer?.fullName || user?.trainer?.fullName || user?.email.split('@')[0]}
            </h2>
            <p className="text-sm text-zinc-300 mt-1">
              {schedules.length} Jadwal program kelas terdaftar di bawah bimbingan Anda
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={fetchStats}
              className="p-3 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white transition"
              title="Refresh Roster"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* DAFTAR KELAS & ROSTER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {schedules.length > 0 ? (
            schedules.map((item: any, idx: number) => (
              <div
                key={item.id}
                className={`rounded-lg p-8 space-y-6 ${
                  idx === 0
                    ? 'border border-gold-400 bg-zinc-900'
                    : 'border border-zinc-800 bg-zinc-900'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs text-gold-400 font-semibold block">
                      {item.dayOfWeek} &middot; {item.time}
                    </span>
                    <h3 className="font-heading text-2xl font-semibold text-white mt-1">
                      {item.className}
                    </h3>
                  </div>

                  <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs font-semibold rounded">
                    Aktif
                  </span>
                </div>

                {/* Kapasitas */}
                <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-lg text-sm flex justify-between items-center">
                  <span>
                    Peserta terdaftar: <strong className="text-white">{item.bookedCount} dari {item.capacity} kuota</strong>
                  </span>
                  <span className="text-gold-400 font-semibold">
                    {item.availableSlots} tempat tersisa
                  </span>
                </div>

                {/* Roster Peserta */}
                <div className="space-y-3">
                  <span className="text-xs text-zinc-500 font-medium block">
                    Peserta terkonfirmasi
                  </span>
                  <div className="space-y-2 text-sm max-h-60 overflow-y-auto pr-1">
                    {item.roster && item.roster.length > 0 ? (
                      item.roster.map((r: any) => (
                        <div key={r.bookingId} className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex justify-between items-center">
                          <div>
                            <span className="font-semibold text-white block">
                              {r.number}. {r.memberName}
                            </span>
                            <span className="text-xs text-zinc-400">{r.planName}</span>
                          </div>
                          <button onClick={() => handleMarkAttended(r.bookingId)} disabled={markingId === r.bookingId} className="px-3 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-xs font-semibold rounded disabled:opacity-50">{markingId === r.bookingId ? 'Memproses...' : 'Mark Attended'}</button>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-zinc-500 py-3 text-center">
                        Belum ada peserta yang mendaftar pada sesi ini.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 p-12 text-center border border-zinc-800 bg-zinc-900 rounded-lg text-zinc-400 text-sm">
              Belum ada jadwal kelas yang ditugaskan kepada Anda.
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};
