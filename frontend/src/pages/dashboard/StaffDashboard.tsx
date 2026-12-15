import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { GymService } from '../../services/gym.service';
import { RefreshCw, CheckCircle2, AlertCircle, QrCode, Camera } from 'lucide-react';
import { Modal } from '../../components/common/Modal';
import { Html5QrcodeScanner } from 'html5-qrcode';

const inputClass = 'bg-zinc-950 border border-zinc-700 px-3 py-2 text-sm text-white rounded focus:outline-none focus:border-gold-400';
const buttonClass = 'px-4 py-2 bg-gold-400 hover:bg-gold-300 text-zinc-950 text-sm font-bold rounded disabled:opacity-50';

export const StaffDashboard: React.FC = () => {
  const [memberIdQuery, setMemberIdQuery] = useState('');
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [attendances, setAttendances] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [plans, setPlans] = useState<any[]>([]);
  const [memberships, setMemberships] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [date, setDate] = useState('');
  const [checkInResult, setCheckInResult] = useState<{ success: boolean; message: string; member?: any } | null>(null);
  const [message, setMessage] = useState('');
  const [memberForm, setMemberForm] = useState({ email: '', password: 'member123', fullName: '', phone: '', address: '', emergencyContact: '' });
  const [saleForm, setSaleForm] = useState({ memberId: '', planId: '', paymentMethod: 'CASH' });

  const loadAll = async () => {
    setLoading(true);
    try {
      const [attendanceData, memberData, planData, membershipData] = await Promise.all([
        GymService.getAttendances(search, date),
        GymService.getMembers(''),
        GymService.getMembershipPlans(true),
        GymService.getMemberships(),
      ]);
      setAttendances(attendanceData.attendances || []);
      setMembers(memberData.members || []);
      setPlans(planData || []);
      setMemberships(membershipData.memberships || []);
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Gagal memuat data resepsionis');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []);

  const processCheckIn = async (identifier: string) => {
    if (!identifier.trim()) return;
    try {
      setLoading(true);
      setCheckInResult(null);
      const res = await GymService.checkIn(identifier.trim());
      setCheckInResult({
        success: true,
        message: res.message || 'ABSENSI BERHASIL. AKSES MASUK DIIZINKAN.',
        member: res.data?.member,
      });
      setMemberIdQuery('');
      await loadAll();
    } catch (err: any) {
      setCheckInResult({
        success: false,
        message: err.response?.data?.message || 'Gagal memverifikasi member.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    await processCheckIn(memberIdQuery);
  };

  useEffect(() => {
    if (!isScannerOpen) return;
    let scanner: Html5QrcodeScanner | null = null;
    const timer = setTimeout(() => {
      try {
        scanner = new Html5QrcodeScanner(
          'qr-reader-container',
          { fps: 10, qrbox: { width: 220, height: 220 } },
          false
        );
        scanner.render(
          (decodedText) => {
            if (scanner) {
              scanner.clear().catch(console.error);
            }
            setIsScannerOpen(false);
            processCheckIn(decodedText);
          },
          () => {}
        );
      } catch (e) {
        console.error('Failed to init scanner', e);
      }
    }, 200);

    return () => {
      clearTimeout(timer);
      if (scanner) {
        scanner.clear().catch(console.error);
      }
    };
  }, [isScannerOpen]);

  const save = async (fn: () => Promise<any>, ok: string) => {
    try {
      await fn();
      setMessage(ok);
      await loadAll();
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Operasi gagal');
    }
  };

  const handleSellMembership = async (e: React.FormEvent) => {
    e.preventDefault();
    const plan = plans.find((p) => p.id === saleForm.planId);
    if (!plan) return;
    await save(async () => {
      const membership = await GymService.subscribePlanForMember(saleForm.memberId, saleForm.planId);
      await GymService.recordPaymentForMember(saleForm.memberId, membership.id, Number(plan.price), saleForm.paymentMethod);
    }, 'Membership dan pembayaran kasir berhasil dicatat');
  };

  return (
    <DashboardLayout title="Terminal Resepsionis & Kasir" subtitle="Check-in, daftar member walk-in, pembayaran tunai/QRIS, dan filter absensi.">
      <div className="space-y-8 max-w-7xl">
        {message && <div className="p-3 rounded border border-gold-400/40 bg-gold-400/10 text-gold-300 text-sm">{message}</div>}

        <div className="border border-gold-400 rounded-lg p-5 sm:p-8 bg-zinc-900 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-semibold text-white">Check-in Kehadiran Member</h2>
              <p className="text-xs text-zinc-400 mt-1">Verifikasi kartu akses melalui input manual atau kamera pemindai QR</p>
            </div>
            <button
              type="button"
              onClick={() => setIsScannerOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-gold-400 border border-gold-400/40 rounded font-semibold text-sm transition"
            >
              <Camera className="w-4 h-4" />
              <span>Buka Kamera Scanner QR</span>
            </button>
          </div>

          <form onSubmit={handleCheckIn} className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <input className={`${inputClass} flex-1 min-w-0`} required value={memberIdQuery} onChange={(e) => setMemberIdQuery(e.target.value)} placeholder="Email atau UUID member" />
            <button className={buttonClass} disabled={loading}>{loading ? 'Memvalidasi...' : 'Verifikasi Masuk'}</button>
          </form>
          {checkInResult && <div className={`p-4 border rounded text-sm ${checkInResult.success ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300' : 'border-red-500/40 bg-red-950/30 text-red-300'}`}>{checkInResult.success ? <CheckCircle2 className="inline h-4 w-4 mr-2"/> : <AlertCircle className="inline h-4 w-4 mr-2"/>}{checkInResult.message}</div>}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <section className="border border-zinc-800 bg-zinc-900 rounded-lg p-5 sm:p-6 space-y-4">
            <h3 className="font-heading text-xl font-semibold text-white">Pendaftaran Member Walk-in</h3>
            <form onSubmit={(e) => { e.preventDefault(); save(() => GymService.createMember(memberForm), 'Member walk-in berhasil didaftarkan'); }} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input className={inputClass} required placeholder="Email" value={memberForm.email} onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}/>
              <input className={inputClass} required placeholder="Password" value={memberForm.password} onChange={(e) => setMemberForm({ ...memberForm, password: e.target.value })}/>
              <input className={inputClass} required placeholder="Nama lengkap" value={memberForm.fullName} onChange={(e) => setMemberForm({ ...memberForm, fullName: e.target.value })}/>
              <input className={inputClass} placeholder="No HP" value={memberForm.phone} onChange={(e) => setMemberForm({ ...memberForm, phone: e.target.value })}/>
              <button className={`${buttonClass} sm:col-span-2`}>Daftarkan Member</button>
            </form>
          </section>

          <section className="border border-zinc-800 bg-zinc-900 rounded-lg p-5 sm:p-6 space-y-4">
            <h3 className="font-heading text-xl font-semibold text-white">Kasir Membership</h3>
            <form onSubmit={handleSellMembership} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select className={inputClass} required value={saleForm.memberId} onChange={(e) => setSaleForm({ ...saleForm, memberId: e.target.value })}><option value="">Pilih member</option>{members.map((m) => <option key={m.id} value={m.id}>{m.fullName}</option>)}</select>
              <select className={inputClass} required value={saleForm.planId} onChange={(e) => setSaleForm({ ...saleForm, planId: e.target.value })}><option value="">Pilih paket</option>{plans.map((p) => <option key={p.id} value={p.id}>{p.name} - Rp {Number(p.price).toLocaleString('id-ID')}</option>)}</select>
              <select className={inputClass} value={saleForm.paymentMethod} onChange={(e) => setSaleForm({ ...saleForm, paymentMethod: e.target.value })}><option>CASH</option><option>QRIS</option><option>TRANSFER</option></select>
              <button className={buttonClass}>Catat Pembayaran</button>
            </form>
            <p className="text-xs text-zinc-500">Pending membership: {memberships.filter((m) => m.status === 'PENDING').length}</p>
          </section>
        </div>

        <section className="border border-zinc-800 bg-zinc-900 rounded-lg p-5 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between gap-3"><h3 className="font-heading text-xl sm:text-2xl font-semibold text-white">Riwayat Absensi</h3><div className="flex flex-wrap sm:flex-nowrap gap-2"><input className={`${inputClass} flex-1 min-w-[140px]`} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari nama/email"/><input className={`${inputClass} flex-1 sm:flex-none`} type="date" value={date} onChange={(e) => setDate(e.target.value)}/><button className={buttonClass} onClick={loadAll}><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}/></button></div></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[540px] text-left text-sm"><thead className="border-b border-zinc-800 text-zinc-400"><tr><th className="pb-3 pr-3">Waktu</th><th className="pb-3 pr-3">Nama Member</th><th className="pb-3 pr-3">Email</th><th className="pb-3">Catatan</th></tr></thead><tbody className="divide-y divide-zinc-800 text-zinc-300">{attendances.map((a) => <tr key={a.id}><td className="py-3 pr-3 whitespace-nowrap">{new Date(a.checkInTime).toLocaleString('id-ID')}</td><td className="py-3 pr-3 font-semibold text-white">{a.member?.fullName}</td><td className="pr-3">{a.member?.user?.email}</td><td>{a.notes}</td></tr>)}</tbody></table></div>
        </section>

        {/* QR Scanner Modal */}
        <Modal
          isOpen={isScannerOpen}
          onClose={() => setIsScannerOpen(false)}
          title="SCANNER QR CODE MEMBER"
          subtitle="Arahkan kartu QR code member ke kamera web/laptop untuk check-in instan."
        >
          <div className="space-y-4">
            <div id="qr-reader-container" className="bg-black rounded-lg overflow-hidden border border-zinc-700 min-h-[260px] flex items-center justify-center text-zinc-400 text-xs" />
            <p className="text-xs text-center text-zinc-400">
              Pastikan Anda mengizinkan akses kamera pada peramban web (browser).
            </p>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
};