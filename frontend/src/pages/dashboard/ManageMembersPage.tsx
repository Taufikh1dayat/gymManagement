import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Plus, Edit3, Trash2, UserPlus, 
  RefreshCw, ShieldCheck, AlertCircle, CheckCircle2, X 
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Modal } from '../../components/common/Modal';
import { GymService } from '../../services/gym.service';

export const ManageMembersPage: React.FC = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Toast
  const [toast, setToast] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isActivateModalOpen, setIsActivateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<any>(null);

  // Forms
  const [addForm, setAddForm] = useState({ fullName: '', email: '', phone: '', password: '' });
  const [editForm, setEditForm] = useState({ fullName: '', phone: '' });
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const data = await GymService.getMembers(searchQuery);
      setMembers(Array.isArray(data) ? data : (data?.members || []));
    } catch (err: any) {
      showToast('error', err.message || 'Gagal memuat data member');
    } finally {
      setLoading(false);
    }
  };

  const fetchPlans = async () => {
    try {
      const data = await GymService.getMembershipPlans(true);
      setPlans(data || []);
      if (data && data.length > 0) {
        setSelectedPlanId(data[0].id);
      }
    } catch (err) {
      console.error('Failed to fetch plans', err);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMembers();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    fetchPlans();
  }, []);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await GymService.createMember(addForm);
      showToast('success', 'Member berhasil ditambahkan');
      setIsAddModalOpen(false);
      setAddForm({ fullName: '', email: '', phone: '', password: '' });
      fetchMembers();
    } catch (err: any) {
      showToast('error', err.message || 'Gagal menambahkan member');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await GymService.updateMember(selectedMember.id, editForm);
      showToast('success', 'Data member berhasil diperbarui');
      setIsEditModalOpen(false);
      fetchMembers();
    } catch (err: any) {
      showToast('error', err.message || 'Gagal memperbarui member');
    } finally {
      setSubmitting(false);
    }
  };

  const handleActivatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlanId) return;
    setSubmitting(true);
    try {
      const plan = plans.find(p => p.id === selectedPlanId);
      const membership = await GymService.subscribePlanForMember(selectedMember.id, selectedPlanId);
      await GymService.recordPaymentForMember(selectedMember.id, membership.id, plan.price, 'CASH');
      showToast('success', 'Membership berhasil diaktifkan dan dibayar');
      setIsActivateModalOpen(false);
      fetchMembers();
    } catch (err: any) {
      showToast('error', err.message || 'Gagal mengaktifkan membership');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteMember = async () => {
    setSubmitting(true);
    try {
      await GymService.deleteMember(selectedMember.id);
      showToast('success', 'Member berhasil dihapus');
      setIsDeleteModalOpen(false);
      fetchMembers();
    } catch (err: any) {
      showToast('error', err.message || 'Gagal menghapus member');
    } finally {
      setSubmitting(false);
    }
  };

  const openEditModal = (member: any) => {
    setSelectedMember(member);
    setEditForm({ fullName: member.fullName, phone: member.phone || '' });
    setIsEditModalOpen(true);
  };

  const openActivateModal = (member: any) => {
    setSelectedMember(member);
    setIsActivateModalOpen(true);
  };

  const openDeleteModal = (member: any) => {
    setSelectedMember(member);
    setIsDeleteModalOpen(true);
  };

  const getMembershipStatus = (member: any) => {
    if (!member.memberships || member.memberships.length === 0) {
      return { label: 'TIDAK AKTIF', color: 'bg-zinc-800 text-zinc-400' };
    }
    const current = member.memberships[0]; // Assuming latest is first
    switch (current.status) {
      case 'ACTIVE': return { label: 'AKTIF', color: 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' };
      case 'EXPIRED': return { label: 'EXPIRED', color: 'bg-red-500/10 text-red-500 border border-red-500/20' };
      case 'PENDING': return { label: 'PENDING', color: 'bg-amber-500/10 text-amber-500 border border-amber-500/20' };
      default: return { label: 'UNKNOWN', color: 'bg-zinc-800 text-zinc-400' };
    }
  };

  return (
    <DashboardLayout title="Kelola Data Member" subtitle="Tambah, edit, dan kelola seluruh data member terdaftar di sistem.">
      <div className="max-w-7xl mx-auto space-y-8 pb-12">
        {/* Feedback Bar */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 rounded-full shadow-lg border ${
                toast.type === 'success' 
                  ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200' 
                  : 'bg-red-950/90 border-red-500/50 text-red-200'
              }`}
            >
              {toast.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              <span className="text-sm font-medium">{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-heading font-bold text-white mb-2">Kelola Data Member</h1>
            <p className="text-zinc-400 font-mono text-sm">MANAJEMEN ANGGOTA GYM & MEMBERSHIP</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Cari member..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 bg-zinc-950 border border-zinc-700 py-2.5 pl-10 pr-4 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400"
              />
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 bg-gold-400 hover:bg-gold-300 text-zinc-950 px-5 py-2.5 rounded-lg font-semibold transition whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Tambah Member Baru</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-300">
              <thead className="bg-zinc-950/50 text-xs font-mono uppercase tracking-wider text-zinc-500 border-b border-zinc-800">
                <tr>
                  <th className="px-6 py-4 font-medium">#</th>
                  <th className="px-6 py-4 font-medium">Nama & Email</th>
                  <th className="px-6 py-4 font-medium">No. Telepon</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Bergabung</th>
                  <th className="px-6 py-4 font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center">
                      <RefreshCw className="w-6 h-6 text-gold-400 animate-spin mx-auto mb-3" />
                      <p className="text-zinc-500 font-mono text-xs uppercase tracking-wider">Memuat Data...</p>
                    </td>
                  </tr>
                ) : members.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-zinc-500">
                      <UserPlus className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                      <p className="font-mono text-sm uppercase tracking-wider">Tidak ada member ditemukan</p>
                    </td>
                  </tr>
                ) : (
                  members.map((member, index) => {
                    const status = getMembershipStatus(member);
                    return (
                      <tr key={member.id} className="hover:bg-zinc-800/40 transition group">
                        <td className="px-6 py-4 text-zinc-500">{index + 1}</td>
                        <td className="px-6 py-4">
                          <div className="font-semibold text-white mb-1">{member.fullName}</div>
                          <div className="font-mono text-xs text-zinc-500">{member.user.email}</div>
                        </td>
                        <td className="px-6 py-4 font-mono text-zinc-400">{member.phone || '-'}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono font-medium tracking-wide ${status.color}`}>
                            {status.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-mono text-xs text-zinc-400">
                          {new Date(member.user.createdAt).toLocaleDateString('id-ID', {
                            day: 'numeric', month: 'short', year: 'numeric'
                          })}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                            <button
                              title="Edit Member"
                              onClick={() => openEditModal(member)}
                              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-700 rounded-lg transition"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              title="Aktifkan Plan"
                              onClick={() => openActivateModal(member)}
                              className="p-2 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition"
                            >
                              <ShieldCheck className="w-4 h-4" />
                            </button>
                            <button
                              title="Hapus Member"
                              onClick={() => openDeleteModal(member)}
                              className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Member Modal */}
        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Tambah Member Baru">
          <form onSubmit={handleAddMember} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">Nama Lengkap</label>
              <input
                required
                type="text"
                value={addForm.fullName}
                onChange={e => setAddForm({ ...addForm, fullName: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-700 px-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400"
                placeholder="Masukkan nama lengkap"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">Email</label>
              <input
                required
                type="email"
                value={addForm.email}
                onChange={e => setAddForm({ ...addForm, email: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-700 px-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400"
                placeholder="email@contoh.com"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">No. Telepon</label>
              <input
                type="tel"
                value={addForm.phone}
                onChange={e => setAddForm({ ...addForm, phone: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-700 px-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400"
                placeholder="08123456789"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">Password Akun</label>
              <input
                required
                type="password"
                value={addForm.password}
                onChange={e => setAddForm({ ...addForm, password: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-700 px-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400"
                placeholder="Minimal 6 karakter"
                minLength={6}
              />
            </div>
            <div className="pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting && <RefreshCw className="w-4 h-4 animate-spin" />}
                Simpan Member
              </button>
            </div>
          </form>
        </Modal>

        {/* Edit Member Modal */}
        <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Data Member">
          <form onSubmit={handleEditMember} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">Nama Lengkap</label>
              <input
                required
                type="text"
                value={editForm.fullName}
                onChange={e => setEditForm({ ...editForm, fullName: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-700 px-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">No. Telepon</label>
              <input
                type="tel"
                value={editForm.phone}
                onChange={e => setEditForm({ ...editForm, phone: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-700 px-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400"
              />
            </div>
            <div className="pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting && <RefreshCw className="w-4 h-4 animate-spin" />}
                Simpan Perubahan
              </button>
            </div>
          </form>
        </Modal>

        {/* Activate Plan Modal */}
        <Modal isOpen={isActivateModalOpen} onClose={() => setIsActivateModalOpen(false)} title="Aktifkan Membership">
          <form onSubmit={handleActivatePlan} className="space-y-6">
            <div className="bg-zinc-950 p-4 rounded-lg border border-zinc-800">
              <p className="text-sm text-zinc-400 mb-1">Member:</p>
              <p className="font-bold text-white text-lg">{selectedMember?.fullName}</p>
              <p className="text-xs font-mono text-zinc-500">{selectedMember?.user.email}</p>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">Pilih Paket Membership</label>
              {plans.length === 0 ? (
                <p className="text-sm text-amber-500 bg-amber-500/10 p-3 rounded-lg border border-amber-500/20">
                  Tidak ada paket membership aktif. Silakan tambahkan paket di menu Paket.
                </p>
              ) : (
                <div className="space-y-3">
                  {plans.map(plan => (
                    <label 
                      key={plan.id} 
                      className={`block p-4 rounded-lg border cursor-pointer transition ${
                        selectedPlanId === plan.id 
                          ? 'bg-gold-400/10 border-gold-400' 
                          : 'bg-zinc-950 border-zinc-700 hover:border-zinc-500'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="plan"
                          value={plan.id}
                          checked={selectedPlanId === plan.id}
                          onChange={() => setSelectedPlanId(plan.id)}
                          className="w-4 h-4 text-gold-400 focus:ring-gold-400 bg-zinc-900 border-zinc-700"
                        />
                        <div className="flex-1">
                          <h4 className="font-bold text-white">{plan.name}</h4>
                          <p className="text-sm font-mono text-zinc-400 mt-1">
                            Rp {plan.price.toLocaleString('id-ID')} / {plan.durationMonths} bulan
                          </p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>
            
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting || plans.length === 0 || !selectedPlanId}
                className="w-full py-3 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting && <RefreshCw className="w-4 h-4 animate-spin" />}
                Aktifkan & Bayar (Cash)
              </button>
            </div>
          </form>
        </Modal>

        {/* Delete Modal */}
        <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Hapus Member">
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-red-400 bg-red-400/10 p-4 rounded-lg border border-red-400/20">
              <AlertCircle className="w-6 h-6 shrink-0" />
              <p className="text-sm">Apakah Anda yakin ingin menghapus member <strong>{selectedMember?.fullName}</strong>? Tindakan ini tidak dapat dibatalkan dan akan menghapus seluruh data membership dan pembayaran terkait.</p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-medium rounded-lg transition"
              >
                Batal
              </button>
              <button
                onClick={handleDeleteMember}
                disabled={submitting}
                className="flex-1 py-3 bg-red-500 hover:bg-red-400 text-white font-bold rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting && <RefreshCw className="w-4 h-4 animate-spin" />}
                Ya, Hapus
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
};
