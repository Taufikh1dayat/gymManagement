import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { useAuth } from '../../contexts/AuthContext';
import { GymService } from '../../services/gym.service';
import { CheckCircle2, AlertCircle, RefreshCw, X } from 'lucide-react';

export const ClassesPage: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<string>('ALL');
  const [schedules, setSchedules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const data = await GymService.getSchedules();
      setSchedules(data);
    } catch (err: any) {
      console.error('Failed to load class schedules:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  const handleBookClass = async (scheduleId: string) => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: '/classes' } } });
      return;
    }

    if (user.role !== 'MEMBER') {
      setFeedback({
        text: 'Hanya akun Member yang dapat melakukan booking sesi kelas.',
        type: 'error',
      });
      return;
    }

    try {
      setBookingId(scheduleId);
      const res = await GymService.bookClass(scheduleId);
      setFeedback({
        text: res.message || 'Sesi kelas berhasil dibooking! Silakan cek kartu dashboard Anda.',
        type: 'success',
      });
      await fetchSchedules();
    } catch (err: any) {
      setFeedback({
        text: err.response?.data?.message || 'Gagal booking kelas. Pastikan membership Anda aktif.',
        type: 'error',
      });
    } finally {
      setBookingId(null);
      setTimeout(() => setFeedback(null), 5000);
    }
  };

  const dayMap: Record<string, string> = {
    MONDAY: 'SENIN',
    TUESDAY: 'SELASA',
    WEDNESDAY: 'RABU',
    THURSDAY: 'KAMIS',
    FRIDAY: 'JUMAT',
    SATURDAY: 'SABTU',
    SUNDAY: 'MINGGU',
  };

  const days = ['ALL', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'];

  const filteredSchedules = selectedDay === 'ALL'
    ? schedules
    : schedules.filter((s) => dayMap[s.dayOfWeek] === selectedDay);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-gold-400 selection:text-zinc-950">
      <Navbar />

      <main className="flex-1 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mb-12">
            <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white">
              Jadwal & Program Kelas
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Semua kelas dipimpin oleh pelatih berpengalaman dengan kapasitas peserta terkontrol untuk menjaga kenyamanan latihan.
            </p>
          </div>

          {/* Feedback Alert */}
          {feedback && (
            <div className={`p-4 mb-8 rounded-lg text-sm flex items-center justify-between ${
              feedback.type === 'success'
                ? 'bg-emerald-950/70 border border-emerald-500/50 text-emerald-300'
                : 'bg-red-950/70 border border-red-500/50 text-red-300'
            }`}>
              <div className="flex items-center space-x-2">
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
              <button onClick={() => setFeedback(null)} className="text-zinc-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Day Filters */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-8 border-b border-zinc-800 text-sm">
            {days.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDay(d)}
                className={`px-4 py-2 font-semibold rounded-lg transition ${
                  selectedDay === d
                    ? 'bg-gold-400 text-zinc-950 font-bold shadow-md'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          {/* Schedule List */}
          <div className="border border-zinc-800 divide-y divide-zinc-800 bg-zinc-900 rounded-lg overflow-hidden">
            {loading ? (
              <div className="p-12 text-center text-zinc-400 flex items-center justify-center space-x-2">
                <RefreshCw className="h-5 w-5 animate-spin" />
                <span>Memuat jadwal kelas...</span>
              </div>
            ) : filteredSchedules.length > 0 ? (
              filteredSchedules.map((item) => {
                const bookedCount = item._count?.bookings ?? 0;
                const capacity = item.class?.capacity ?? 20;
                const isFull = bookedCount >= capacity;
                const idDay = dayMap[item.dayOfWeek] || item.dayOfWeek;

                return (
                  <div
                    key={item.id}
                    className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-zinc-800/40 transition"
                  >
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex items-center space-x-3 text-xs font-semibold text-zinc-400">
                        <span className="bg-gold-400/10 text-gold-400 border border-gold-400/20 px-2 py-0.5 rounded font-bold">
                          {idDay}
                        </span>
                        <span>{item.startTime} — {item.endTime} WIB</span>
                        <span>•</span>
                        <span>Kapasitas: {capacity} Peserta</span>
                      </div>

                      <h3 className="font-heading text-2xl font-bold text-white">
                        {item.class?.name}
                      </h3>

                      <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                        {item.class?.description || 'Latihan terstruktur untuk pembentukan fisik dan performa optimal.'}
                      </p>

                      <p className="text-xs text-zinc-400 pt-1 font-medium">
                        Pelatih: <strong className="text-zinc-200">{item.trainer?.fullName}</strong> ({item.trainer?.specialization || 'Instruktur'})
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between lg:justify-center gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-zinc-800">
                      <span className={`text-xs font-bold ${isFull ? 'text-zinc-500' : 'text-emerald-400'}`}>
                        {isFull ? 'Kelas Penuh' : `Kapasitas: ${bookedCount}/${capacity} Peserta`}
                      </span>

                      <button
                        onClick={() => handleBookClass(item.id)}
                        disabled={isFull || bookingId === item.id}
                        className={`px-6 py-2.5 rounded-lg text-sm font-bold transition shadow-md ${
                          isFull
                            ? 'bg-zinc-800 text-zinc-500 pointer-events-none'
                            : 'bg-gold-400 hover:bg-gold-300 text-zinc-950'
                        }`}
                      >
                        {bookingId === item.id
                          ? 'Memproses...'
                          : isFull
                          ? 'Penuh'
                          : user
                          ? 'Booking Kelas'
                          : 'Masuk untuk Booking'}
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-12 text-center text-zinc-500 text-sm">
                Tidak ada kelas yang dijadwalkan pada hari {selectedDay}.
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
