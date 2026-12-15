import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { GymService } from '../../services/gym.service';
import { ArrowRight, CheckCircle, Flame, Calendar, X, RefreshCw, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export const MemberDashboard: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [plans, setPlans] = useState<any[]>([]);
  const [buyingPlanId, setBuyingPlanId] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [res, plansRes] = await Promise.all([
        GymService.getMemberDashboard(),
        GymService.getMembershipPlans(true),
      ]);
      setData(res);
      setPlans(Array.isArray(plansRes) ? plansRes : []);
    } catch (err: any) {
      console.error('Failed to load member dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCancelBooking = async (bookingId: string) => {
    if (!window.confirm('Apakah Anda yakin ingin membatalkan booking kelas ini?')) return;
    try {
      setCancellingId(bookingId);
      await GymService.cancelBooking(bookingId);
      setMessage({ text: 'Booking kelas berhasil dibatalkan', type: 'success' });
      await fetchDashboardData();
    } catch (err: any) {
      setMessage({ text: err.response?.data?.message || 'Gagal membatalkan booking', type: 'error' });
    } finally {
      setCancellingId(null);
      setTimeout(() => setMessage(null), 4000);
    }
  };


  const handleBuyPlan = async (planId: string) => {
    const plan = plans.find((item) => item.id === planId);
    if (!plan) return;
    try {
      setBuyingPlanId(planId);
      const membership = await GymService.subscribePlan(planId);
      await GymService.recordPayment(membership.id, Number(plan.price), 'CASH');
      setMessage({ text: 'Membership berhasil dibeli/diperpanjang', type: 'success' });
      await fetchDashboardData();
    } catch (err: any) {
      setMessage({ text: err.response?.data?.message || 'Gagal membeli paket membership', type: 'error' });
    } finally {
      setBuyingPlanId(null);
      setTimeout(() => setMessage(null), 4000);
    }
  };
  const membership = data?.member?.membership;
  const isExpired = membership?.status === 'EXPIRED';
  const isActive = membership?.status === 'ACTIVE';

  return (
    <DashboardLayout
      title="Member Latihan"
      subtitle="Informasi status keanggotaan, jadwal kelas yang diikuti, dan riwayat absensi Anda."
    >
      <div className="space-y-8 max-w-7xl">
        {message && (
          <div className={`p-4 rounded-lg text-sm flex items-center justify-between ${
            message.type === 'success'
              ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'
              : 'bg-red-950/60 border border-red-500/40 text-red-300'
          }`}>
            <span>{message.text}</span>
            <button onClick={() => setMessage(null)} className="text-zinc-400 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}


        <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-8 space-y-4">
          <div>
            <h3 className="font-heading text-2xl font-semibold text-white">Beli / Perpanjang Membership</h3>
            <p className="text-sm text-zinc-400 mt-1">Pilih paket aktif. Pembayaran demo dicatat tunai.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <div key={plan.id} className="p-5 border border-zinc-800 bg-zinc-950 rounded-lg space-y-3">
                <div>
                  <h4 className="font-heading text-lg font-semibold text-white">{plan.name}</h4>
                  <p className="text-xs text-zinc-400">{plan.durationInDays} hari</p>
                </div>
                <p className="text-gold-400 font-semibold">Rp {Number(plan.price).toLocaleString('id-ID')}</p>
                <button
                  onClick={() => handleBuyPlan(plan.id)}
                  disabled={buyingPlanId === plan.id}
                  className="w-full px-4 py-2 bg-gold-400 hover:bg-gold-300 text-zinc-950 text-sm font-bold rounded disabled:opacity-50"
                >
                  {buyingPlanId === plan.id ? 'Memproses...' : isActive ? 'Perpanjang Paket' : 'Beli Paket'}
                </button>
              </div>
            ))}
          </div>
        </div>
        {/* TOP ROW: KARTU DIGITAL & STATS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Kartu Member Digital */}
          <div className="lg:col-span-7 border border-gold-400 rounded-lg p-5 sm:p-8 bg-zinc-900 flex flex-col justify-between relative">
            <div className="flex flex-wrap justify-between items-start gap-3">
              <div>
                <span className="text-xs font-semibold text-gold-400 uppercase tracking-wider block">
                  Kartu akses
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-white mt-1">
                  {membership ? membership.planName : 'Belum Ada Paket Aktif'}
                </h2>
                <p className="text-sm text-zinc-300 mt-1">
                  Nama: <strong className="text-white">{data?.member?.fullName || user?.email.split('@')[0]}</strong>
                </p>
              </div>

              <span className={`px-3 py-1 text-xs font-semibold uppercase rounded ${
                isActive
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : isExpired
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              }`}>
                {membership ? membership.status : 'NONAKTIF'}
              </span>
            </div>

            {/* Scan ID & Masa Berlaku */}
            <div className="my-8 py-5 border-y border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-white rounded-lg shadow-lg flex-shrink-0 flex items-center justify-center">
                  <QRCodeSVG
                    value={data?.member?.email || user?.email || 'MEMBER_UNREGISTERED'}
                    size={72}
                    level="M"
                  />
                </div>
                <div>
                  <span className="text-xs text-zinc-400 block font-medium flex items-center gap-1.5">
                    <QrCode className="w-3.5 h-3.5 text-gold-400" /> QR Card & Kode Check-in
                  </span>
                  <span className="font-mono text-xl sm:text-2xl font-semibold text-white tracking-wider">
                    {data?.member?.id ? `KNT-${data.member.id.substring(0, 8).toUpperCase()}` : 'KNT-9082-4112'}
                  </span>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Tunjukkan QR ke resepsionis untuk akses masuk</p>
                </div>
              </div>

              <div className="text-left sm:text-right space-y-1">
                <span className="text-xs text-zinc-400 block font-medium">Berlaku hingga</span>
                <span className="text-white font-bold text-base">
                  {membership?.endDate || 'Silakan pilih paket'}
                </span>
                {membership?.daysRemaining !== undefined && (
                  <span className={`block text-xs font-semibold ${isActive ? 'text-gold-400' : 'text-red-400'}`}>
                    {isActive ? `(Sisa ${membership.daysRemaining} Hari Lagi)` : '(Masa Aktif Habis)'}
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
              <span className="text-zinc-300 break-all">
                Email: <strong className="text-white">{data?.member?.email || user?.email}</strong>
              </span>

              <Link
                to="/pricing"
                className="px-5 py-2.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold rounded-lg shadow transition text-center"
              >
                {isActive ? 'Perpanjang / Upgrade Paket' : 'Aktifkan Membership'}
              </Link>
            </div>
          </div>

          {/* Ringkasan Performa */}
          <div className="lg:col-span-5 border border-zinc-800 p-8 bg-zinc-900 rounded-lg flex flex-col justify-between space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-gold-400 uppercase tracking-wider block">
                Aktivitas bulan ini
              </span>
              <button onClick={fetchDashboardData} className="text-zinc-400 hover:text-white" title="Refresh">
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-baseline border-b border-zinc-800 pb-3">
                <span className="text-zinc-300">Total Kunjungan Gym</span>
                <span className="font-heading text-2xl font-semibold text-white">
                  {data?.stats?.monthVisits ?? 0} Kali
                </span>
              </div>

              <div className="flex justify-between items-baseline border-b border-zinc-800 pb-3">
                <span className="text-zinc-300">Kelas Terdaftar</span>
                <span className="font-heading text-2xl font-semibold text-white">
                  {data?.stats?.activeClassesCount ?? 0} Sesi
                </span>
              </div>

              <div className="flex justify-between items-baseline">
                <span className="text-zinc-300">Status Keanggotaan</span>
                <span className="font-heading text-lg font-bold text-gold-400">
                  {isActive ? 'Aktif' : 'Perlu Aktivasi'}
                </span>
              </div>
            </div>

            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-400 leading-relaxed">
              Tips: Tunjukkan kode barcode atau sebutkan email terdaftar Anda ke meja resepsionis saat memasuki gym.
            </div>
          </div>
        </div>

        {/* KELAS YANG SUDAH DIBOOKING */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-heading text-2xl font-semibold text-white">
                Kelas yang Terdaftar
              </h3>
              <p className="text-sm text-zinc-400 mt-1">Jadwal sesi latihan terkonfirmasi yang akan Anda hadiri.</p>
            </div>

            <Link
              to="/classes"
              className="text-sm font-semibold text-gold-400 hover:text-gold-300 flex items-center space-x-1"
            >
              <span>Booking Lain</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="border border-zinc-800 rounded-lg overflow-hidden divide-y divide-zinc-800 bg-zinc-950">
            {data?.upcomingBookings && data.upcomingBookings.length > 0 ? (
              data.upcomingBookings.map((booking: any) => (
                <div key={booking.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-3 text-xs font-semibold text-zinc-400">
                      <span className="bg-gold-400/10 text-gold-400 border border-gold-400/20 px-2 py-0.5 rounded font-bold">
                        {booking.dayOfWeek}
                      </span>
                      <span>&middot;</span>
                      <span>{booking.time}</span>
                      <span>&middot;</span>
                      <span>Tanggal: {booking.bookingDate}</span>
                    </div>
                    <h4 className="font-heading text-xl font-semibold text-white">
                      {booking.className}
                    </h4>
                    <p className="text-sm text-zinc-400">
                      Instruktur: {booking.trainerName}
                    </p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="px-3.5 py-1.5 text-xs font-semibold text-emerald-400 border border-emerald-500/30 bg-emerald-500/10 rounded-lg">
                      Terkonfirmasi
                    </span>
                    <button
                      onClick={() => handleCancelBooking(booking.id)}
                      disabled={cancellingId === booking.id}
                      className="px-3 py-1.5 text-xs font-semibold text-red-400 hover:text-red-300 bg-red-950/40 hover:bg-red-900/40 border border-red-800 rounded-lg transition disabled:opacity-50"
                    >
                      {cancellingId === booking.id ? 'Membatalkan...' : 'Batal'}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-zinc-400 text-sm space-y-3">
                <p>Belum ada sesi kelas yang Anda booking saat ini.</p>
                <Link
                  to="/classes"
                  className="inline-block px-4 py-2 bg-gold-400 hover:bg-gold-300 text-zinc-950 text-xs font-semibold rounded-lg transition"
                >
                  Lihat Jadwal & Pesan Kelas
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* RIWAYAT PEMBAYARAN */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-8 space-y-6">
          <div>
            <h3 className="font-heading text-2xl font-semibold text-white">
              Riwayat Pembayaran & Invoice
            </h3>
            <p className="text-sm text-zinc-400 mt-1">Daftar transaksi pembayaran membership Anda.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-800 text-zinc-400 font-semibold">
                <tr>
                  <th className="pb-3">No. Transaksi</th>
                  <th className="pb-3">Paket</th>
                  <th className="pb-3">Tanggal</th>
                  <th className="pb-3">Metode</th>
                  <th className="pb-3 text-right">Nominal</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                {data?.recentPayments && data.recentPayments.length > 0 ? (
                  data.recentPayments.map((pay: any) => (
                    <tr key={pay.id} className="hover:bg-zinc-800/40">
                      <td className="py-4 font-mono font-semibold text-white">
                        INV-{pay.id.substring(0, 8).toUpperCase()}
                      </td>
                      <td className="py-4">{pay.planName}</td>
                      <td className="py-4 text-zinc-400">{pay.date}</td>
                      <td className="py-4 text-zinc-400">{pay.paymentMethod}</td>
                      <td className="py-4 font-semibold text-white text-right">{pay.amount}</td>
                      <td className="py-4 text-right">
                        <span className={`font-bold ${pay.status === 'PAID' ? 'text-emerald-400' : 'text-amber-400'}`}>
                          {pay.status === 'PAID' ? 'Lunas' : pay.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-zinc-500">
                      Belum ada catatan pembayaran.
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
