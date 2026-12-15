import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { GymService } from '../../services/gym.service';
import { Plus, RefreshCw, Trash2 } from 'lucide-react';

const inputClass = 'bg-zinc-950 border border-zinc-700 px-3 py-2 text-sm text-white rounded focus:outline-none focus:border-gold-400';
const buttonClass = 'px-4 py-2 bg-gold-400 hover:bg-gold-300 text-zinc-950 text-sm font-bold rounded disabled:opacity-50';

export const AdminDashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [members, setMembers] = useState<any[]>([]);
  const [plans, setPlans] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [schedules, setSchedules] = useState<any[]>([]);
  const [trainers, setTrainers] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [memberForm, setMemberForm] = useState({ email: '', password: 'member123', fullName: '', phone: '', address: '', emergencyContact: '' });
  const [planForm, setPlanForm] = useState({ name: '', description: '', durationInDays: 30, price: 0, isActive: true });
  const [classForm, setClassForm] = useState({ name: '', description: '', capacity: 20, imageUrl: '' });
  const [scheduleForm, setScheduleForm] = useState({ classId: '', trainerId: '', dayOfWeek: 'MONDAY', startTime: '08:00', endTime: '09:00' });

  const loadAll = async () => {
    setLoading(true);
    try {
      const [stats, memberData, planData, classData, scheduleData, trainerData] = await Promise.all([
        GymService.getAdminDashboard(),
        GymService.getMembers(search),
        GymService.getMembershipPlans(false),
        GymService.getClasses(),
        GymService.getSchedules(),
        GymService.getTrainers(),
      ]);
      setData(stats);
      setMembers(memberData.members || []);
      setPlans(planData || []);
      setClasses(classData || []);
      setSchedules(scheduleData || []);
      setTrainers(trainerData || []);
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Gagal memuat data admin');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []);

  const save = async (fn: () => Promise<any>, ok: string) => {
    try {
      await fn();
      setMessage(ok);
      await loadAll();
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Operasi gagal');
    }
  };

  return (
    <DashboardLayout title="Panel Manajemen Admin" subtitle="Kelola member, paket, kelas, dan jadwal langsung dari dashboard.">
      <div className="space-y-8 max-w-7xl">
        {message && <div className="p-3 rounded border border-gold-400/40 bg-gold-400/10 text-gold-300 text-sm">{message}</div>}

        <div className="border border-zinc-800 bg-zinc-800 rounded-lg overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px text-sm">
          {[['Total member', data?.metrics?.totalMembers ?? 0], ['Membership aktif', data?.metrics?.activeMembers ?? 0], ['Check-in hari ini', data?.metrics?.todayCheckIns ?? 0], ['Omzet bulan ini', data?.metrics?.formattedMonthlyRevenue ?? 'Rp 0']].map(([label, value]) => (
            <div key={label} className="p-4 sm:p-5 bg-zinc-900"><p className="text-xs text-zinc-500 font-medium">{label}</p><p className="text-2xl sm:text-3xl font-heading font-semibold text-white mt-1 truncate">{value}</p></div>
          ))}
        </div>

        <section className="border border-zinc-800 bg-zinc-900 rounded-lg p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between gap-3"><h3 className="font-heading text-xl font-semibold text-white">Manajemen Member</h3><div className="flex gap-2"><input className={`${inputClass} flex-1 min-w-0`} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari nama/email"/><button className={buttonClass} onClick={loadAll}><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /></button></div></div>
          <form onSubmit={(e) => { e.preventDefault(); save(() => GymService.createMember(memberForm), 'Member baru dibuat'); }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2">
            <input className={inputClass} required placeholder="Email" value={memberForm.email} onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}/>
            <input className={inputClass} required placeholder="Password" value={memberForm.password} onChange={(e) => setMemberForm({ ...memberForm, password: e.target.value })}/>
            <input className={inputClass} required placeholder="Nama lengkap" value={memberForm.fullName} onChange={(e) => setMemberForm({ ...memberForm, fullName: e.target.value })}/>
            <input className={inputClass} placeholder="No HP" value={memberForm.phone} onChange={(e) => setMemberForm({ ...memberForm, phone: e.target.value })}/>
            <input className={inputClass} placeholder="Alamat" value={memberForm.address} onChange={(e) => setMemberForm({ ...memberForm, address: e.target.value })}/>
            <button className={buttonClass}><Plus className="h-4 w-4 inline mr-1"/>Tambah</button>
          </form>
          <div className="overflow-x-auto"><table className="w-full min-w-[520px] text-sm"><tbody className="divide-y divide-zinc-800">{members.map((m) => <tr key={m.id}><td className="py-3 pr-3 text-white font-bold">{m.fullName}<span className="block text-xs text-zinc-400">{m.user?.email}</span></td><td className="pr-3">{m.phone || '-'}</td><td className="pr-3">{m.memberships?.[0]?.status || 'NONAKTIF'}</td><td className="text-right"><button className="text-red-400 p-1" onClick={() => save(() => GymService.deleteMember(m.id), 'Member dinonaktifkan/dihapus')}><Trash2 className="h-4 w-4"/></button></td></tr>)}</tbody></table></div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <section className="border border-zinc-800 bg-zinc-900 rounded-lg p-4 sm:p-6 space-y-4">
            <h3 className="font-heading text-xl font-semibold text-white">Paket Membership</h3>
            <form onSubmit={(e) => { e.preventDefault(); save(() => GymService.createMembershipPlan(planForm), 'Paket dibuat'); }} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input className={inputClass} required placeholder="Nama paket" value={planForm.name} onChange={(e) => setPlanForm({ ...planForm, name: e.target.value })}/>
              <input className={inputClass} type="number" required placeholder="Harga" value={planForm.price} onChange={(e) => setPlanForm({ ...planForm, price: Number(e.target.value) })}/>
              <input className={inputClass} type="number" required placeholder="Durasi hari" value={planForm.durationInDays} onChange={(e) => setPlanForm({ ...planForm, durationInDays: Number(e.target.value) })}/>
              <button className={buttonClass}>Tambah Paket</button>
            </form>
            {plans.map((p) => <div key={p.id} className="p-3 bg-zinc-950 border border-zinc-800 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"><span className="text-white font-bold">{p.name} — Rp {Number(p.price).toLocaleString('id-ID')} / {p.durationInDays} hari</span><button className="text-red-400 self-start sm:self-auto" onClick={() => save(() => GymService.deleteMembershipPlan(p.id), 'Paket dinonaktifkan')}>Nonaktifkan</button></div>)}
          </section>

          <section className="border border-zinc-800 bg-zinc-900 rounded-lg p-4 sm:p-6 space-y-4">
            <h3 className="font-heading text-xl font-semibold text-white">Kelas & Jadwal</h3>
            <form onSubmit={(e) => { e.preventDefault(); save(() => GymService.createClass({ ...classForm, imageUrl: classForm.imageUrl || undefined }), 'Kelas dibuat'); }} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input className={inputClass} required placeholder="Nama kelas" value={classForm.name} onChange={(e) => setClassForm({ ...classForm, name: e.target.value })}/>
              <input className={inputClass} type="number" required placeholder="Kapasitas" value={classForm.capacity} onChange={(e) => setClassForm({ ...classForm, capacity: Number(e.target.value) })}/>
              <input className={`${inputClass} sm:col-span-2`} placeholder="Deskripsi" value={classForm.description} onChange={(e) => setClassForm({ ...classForm, description: e.target.value })}/>
              <button className={`${buttonClass} sm:col-span-2`}>Tambah Kelas</button>
            </form>
            <form onSubmit={(e) => { e.preventDefault(); save(() => GymService.createSchedule(scheduleForm), 'Jadwal dibuat'); }} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select className={inputClass} required value={scheduleForm.classId} onChange={(e) => setScheduleForm({ ...scheduleForm, classId: e.target.value })}><option value="">Pilih kelas</option>{classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
              <select className={inputClass} required value={scheduleForm.trainerId} onChange={(e) => setScheduleForm({ ...scheduleForm, trainerId: e.target.value })}><option value="">Pilih trainer</option>{trainers.map((t) => <option key={t.id} value={t.id}>{t.fullName}</option>)}</select>
              <select className={inputClass} value={scheduleForm.dayOfWeek} onChange={(e) => setScheduleForm({ ...scheduleForm, dayOfWeek: e.target.value })}>{['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY'].map((d) => <option key={d}>{d}</option>)}</select>
              <div className="grid grid-cols-2 gap-2"><input className={inputClass} type="time" value={scheduleForm.startTime} onChange={(e) => setScheduleForm({ ...scheduleForm, startTime: e.target.value })}/><input className={inputClass} type="time" value={scheduleForm.endTime} onChange={(e) => setScheduleForm({ ...scheduleForm, endTime: e.target.value })}/></div>
              <button className={`${buttonClass} sm:col-span-2`}>Tambah Jadwal</button>
            </form>
            {schedules.slice(0, 8).map((s) => <div key={s.id} className="p-3 bg-zinc-950 border border-zinc-800 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"><span className="text-white">{s.class?.name} — {s.trainer?.fullName} — {s.dayOfWeek} {s.startTime}</span><button className="text-red-400 self-start sm:self-auto" onClick={() => save(() => GymService.deleteSchedule(s.id), 'Jadwal dihapus')}>Hapus</button></div>)}
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
};