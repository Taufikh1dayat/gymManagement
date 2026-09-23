import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Edit3,
  Trash2,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  X,
  Package,
  TrendingUp,
  TrendingDown,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Modal } from '../../components/common/Modal';
import { GymService } from '../../services/gym.service';

interface MembershipPlan {
  id: string;
  name: string;
  durationInDays: number;
  price: number;
  description: string | null;
  isActive: boolean;
  createdAt: string;
}

export const ManagePlansPage: React.FC = () => {
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  // Selected plan for edit/delete
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    durationInDays: 30,
    price: 0,
    description: '',
    isActive: true
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchPlans = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await GymService.getMembershipPlans();
      setPlans(data);
    } catch (err: any) {
      setError(err.message || 'Gagal memuat paket membership');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const activePlans = plans.filter(p => p.isActive);
  const totalActive = activePlans.length;
  const minPrice = activePlans.length > 0 ? Math.min(...activePlans.map(p => p.price)) : 0;
  const maxPrice = activePlans.length > 0 ? Math.max(...activePlans.map(p => p.price)) : 0;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: Number(value) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const openAddModal = () => {
    setFormData({
      name: '',
      durationInDays: 30,
      price: 0,
      description: '',
      isActive: true
    });
    setIsAddModalOpen(true);
  };

  const openEditModal = (plan: MembershipPlan) => {
    setSelectedPlan(plan);
    setFormData({
      name: plan.name,
      durationInDays: plan.durationInDays,
      price: plan.price,
      description: plan.description || '',
      isActive: plan.isActive
    });
    setIsEditModalOpen(true);
  };

  const openDeleteModal = (plan: MembershipPlan) => {
    setSelectedPlan(plan);
    setIsDeleteModalOpen(true);
  };

  const handleCreatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await GymService.createMembershipPlan({
        name: formData.name,
        durationInDays: formData.durationInDays,
        price: formData.price,
        description: formData.description || undefined,
        isActive: formData.isActive
      });
      setSuccessMsg('Paket berhasil ditambahkan');
      setIsAddModalOpen(false);
      fetchPlans();
    } catch (err: any) {
      setError(err.message || 'Gagal menambahkan paket');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    
    setIsSubmitting(true);
    setError(null);
    try {
      await GymService.updateMembershipPlan(selectedPlan.id, {
        name: formData.name,
        durationInDays: formData.durationInDays,
        price: formData.price,
        description: formData.description || undefined,
        isActive: formData.isActive
      });
      setSuccessMsg('Paket berhasil diperbarui');
      setIsEditModalOpen(false);
      fetchPlans();
    } catch (err: any) {
      setError(err.message || 'Gagal memperbarui paket');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleActive = async (plan: MembershipPlan) => {
    try {
      await GymService.updateMembershipPlan(plan.id, {
        isActive: !plan.isActive
      });
      setSuccessMsg(`Status paket "${plan.name}" berhasil diubah`);
      fetchPlans();
    } catch (err: any) {
      setError(err.message || 'Gagal mengubah status paket');
    }
  };

  const handleDeletePlan = async () => {
    if (!selectedPlan) return;
    
    setIsSubmitting(true);
    setError(null);
    try {
      await GymService.deleteMembershipPlan(selectedPlan.id);
      setSuccessMsg('Paket berhasil dihapus');
      setIsDeleteModalOpen(false);
      fetchPlans();
    } catch (err: any) {
      setError(err.message || 'Gagal menghapus paket');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout title="Kelola Paket Membership" subtitle="Atur paket keanggotaan, durasi, dan harga yang tersedia.">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-heading font-black text-white tracking-tight">Kelola Paket Membership</h1>
            <p className="text-zinc-400 mt-1">Atur durasi, harga, dan ketersediaan paket keanggotaan gym.</p>
          </div>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 px-5 py-2.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-semibold rounded-lg transition-colors"
          >
            <Plus size={20} />
            <span>Tambah Paket Baru</span>
          </button>
        </div>

        {/* Feedback Messages */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3 text-red-500">
                <AlertCircle size={20} />
                <span className="font-medium">{error}</span>
              </div>
              <button onClick={() => setError(null)} className="text-red-500/80 hover:text-red-500">
                <X size={20} />
              </button>
            </motion.div>
          )}
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-4 flex items-center gap-3 text-emerald-500"
            >
              <CheckCircle2 size={20} />
              <span className="font-medium">{successMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">Total Paket Aktif</h3>
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <Package size={20} />
              </div>
            </div>
            <p className="text-3xl font-heading font-black text-white">{totalActive}</p>
          </div>
          
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">Harga Terendah</h3>
              <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400">
                <TrendingDown size={20} />
              </div>
            </div>
            <p className="text-3xl font-heading font-black text-white">
              {activePlans.length > 0 ? formatPrice(minPrice) : '-'}
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">Harga Tertinggi</h3>
              <div className="w-10 h-10 rounded-full bg-gold-400/10 flex items-center justify-center text-gold-400">
                <TrendingUp size={20} />
              </div>
            </div>
            <p className="text-3xl font-heading font-black text-white">
              {activePlans.length > 0 ? formatPrice(maxPrice) : '-'}
            </p>
          </div>
        </div>

        {/* Plans Table */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          {isLoading ? (
            <div className="p-12 flex flex-col items-center justify-center text-zinc-500">
              <RefreshCw className="animate-spin mb-4" size={32} />
              <p>Memuat paket membership...</p>
            </div>
          ) : plans.length === 0 ? (
            <div className="p-12 flex flex-col items-center justify-center text-zinc-500">
              <Package size={48} className="mb-4 text-zinc-700" />
              <p className="text-lg">Belum ada paket membership.</p>
              <p className="text-sm">Klik 'Tambah Paket Baru' untuk membuat paket pertama.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-zinc-950/50 border-b border-zinc-800">
                  <tr>
                    <th className="px-6 py-4 font-mono text-xs tracking-widest uppercase text-zinc-500 w-16">#</th>
                    <th className="px-6 py-4 font-mono text-xs tracking-widest uppercase text-zinc-500">Nama Paket</th>
                    <th className="px-6 py-4 font-mono text-xs tracking-widest uppercase text-zinc-500">Durasi</th>
                    <th className="px-6 py-4 font-mono text-xs tracking-widest uppercase text-zinc-500">Harga</th>
                    <th className="px-6 py-4 font-mono text-xs tracking-widest uppercase text-zinc-500">Status</th>
                    <th className="px-6 py-4 font-mono text-xs tracking-widest uppercase text-zinc-500 hidden md:table-cell">Deskripsi</th>
                    <th className="px-6 py-4 font-mono text-xs tracking-widest uppercase text-zinc-500 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {plans.map((plan, index) => (
                    <tr key={plan.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/40 transition-colors">
                      <td className="px-6 py-4 text-zinc-500 font-mono text-sm">{index + 1}</td>
                      <td className="px-6 py-4 font-semibold text-white">{plan.name}</td>
                      <td className="px-6 py-4 text-zinc-300">{plan.durationInDays} Hari</td>
                      <td className="px-6 py-4 font-mono text-gold-400">{formatPrice(plan.price)}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                          plan.isActive ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                        }`}>
                          {plan.isActive ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-zinc-400 text-sm hidden md:table-cell max-w-xs truncate">
                        {plan.description || '-'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleToggleActive(plan)}
                            className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                            title={plan.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                          >
                            {plan.isActive ? <ToggleRight size={18} className="text-emerald-500" /> : <ToggleLeft size={18} />}
                          </button>
                          <button
                            onClick={() => openEditModal(plan)}
                            className="p-2 text-zinc-400 hover:text-gold-400 hover:bg-zinc-800 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit3 size={18} />
                          </button>
                          <button
                            onClick={() => openDeleteModal(plan)}
                            className="p-2 text-zinc-400 hover:text-red-500 hover:bg-zinc-800 rounded-lg transition-colors"
                            title="Hapus"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add Plan Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Tambah Paket Membership">
        <form onSubmit={handleCreatePlan} className="space-y-4">
          <div>
            <label className="block text-sm font-mono tracking-wider text-zinc-400 mb-1.5 uppercase">Nama Paket</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors"
              placeholder="Contoh: Paket 1 Bulan"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-mono tracking-wider text-zinc-400 mb-1.5 uppercase">Durasi (Hari)</label>
              <input
                type="number"
                name="durationInDays"
                required
                min="1"
                value={formData.durationInDays}
                onChange={handleInputChange}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-mono tracking-wider text-zinc-400 mb-1.5 uppercase">Harga (Rp)</label>
              <input
                type="number"
                name="price"
                required
                min="0"
                value={formData.price}
                onChange={handleInputChange}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-mono tracking-wider text-zinc-400 mb-1.5 uppercase">Deskripsi</label>
            <textarea
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleInputChange}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors resize-none"
              placeholder="Fasilitas dan ketentuan paket..."
            ></textarea>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              id="isActiveAdd"
              name="isActive"
              checked={formData.isActive}
              onChange={handleInputChange}
              className="w-4 h-4 rounded border-zinc-700 text-gold-400 focus:ring-gold-400 focus:ring-offset-zinc-900 bg-zinc-950"
            />
            <label htmlFor="isActiveAdd" className="text-sm text-zinc-300">Aktifkan paket ini langsung</label>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-zinc-800 mt-6">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors font-medium"
              disabled={isSubmitting}
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gold-400 hover:bg-gold-300 text-zinc-950 rounded-lg transition-colors font-semibold flex items-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? <RefreshCw size={18} className="animate-spin" /> : null}
              Simpan
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Plan Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Paket Membership">
        <form onSubmit={handleUpdatePlan} className="space-y-4">
          <div>
            <label className="block text-sm font-mono tracking-wider text-zinc-400 mb-1.5 uppercase">Nama Paket</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-mono tracking-wider text-zinc-400 mb-1.5 uppercase">Durasi (Hari)</label>
              <input
                type="number"
                name="durationInDays"
                required
                min="1"
                value={formData.durationInDays}
                onChange={handleInputChange}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-mono tracking-wider text-zinc-400 mb-1.5 uppercase">Harga (Rp)</label>
              <input
                type="number"
                name="price"
                required
                min="0"
                value={formData.price}
                onChange={handleInputChange}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-mono tracking-wider text-zinc-400 mb-1.5 uppercase">Deskripsi</label>
            <textarea
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleInputChange}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors resize-none"
            ></textarea>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              id="isActiveEdit"
              name="isActive"
              checked={formData.isActive}
              onChange={handleInputChange}
              className="w-4 h-4 rounded border-zinc-700 text-gold-400 focus:ring-gold-400 focus:ring-offset-zinc-900 bg-zinc-950"
            />
            <label htmlFor="isActiveEdit" className="text-sm text-zinc-300">Status Aktif</label>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-zinc-800 mt-6">
            <button
              type="button"
              onClick={() => setIsEditModalOpen(false)}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors font-medium"
              disabled={isSubmitting}
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gold-400 hover:bg-gold-300 text-zinc-950 rounded-lg transition-colors font-semibold flex items-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? <RefreshCw size={18} className="animate-spin" /> : null}
              Simpan Perubahan
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Hapus Paket">
        <div className="space-y-4">
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-400 flex gap-3">
            <AlertCircle size={24} className="shrink-0" />
            <p>
              Apakah Anda yakin ingin menghapus paket <strong>{selectedPlan?.name}</strong>? 
              Tindakan ini tidak dapat dibatalkan.
            </p>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-zinc-800 mt-6">
            <button
              type="button"
              onClick={() => setIsDeleteModalOpen(false)}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors font-medium"
              disabled={isSubmitting}
            >
              Batal
            </button>
            <button
              onClick={handleDeletePlan}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-medium flex items-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? <RefreshCw size={18} className="animate-spin" /> : <Trash2 size={18} />}
              Hapus
            </button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};
