import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Edit3, Trash2, RefreshCw, CheckCircle2,
  AlertCircle, X, Calendar, BookOpen
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Modal } from '../../components/common/Modal';
import { GymService } from '../../services/gym.service';

const DAYS_MAP: Record<string, string> = {
  MONDAY: 'Senin',
  TUESDAY: 'Selasa',
  WEDNESDAY: 'Rabu',
  THURSDAY: 'Kamis',
  FRIDAY: 'Jumat',
  SATURDAY: 'Sabtu',
  SUNDAY: 'Minggu'
};

export const ManageClassesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'classes' | 'schedules'>('classes');
  
  const [classes, setClasses] = useState<any[]>([]);
  const [schedules, setSchedules] = useState<any[]>([]);
  const [trainers, setTrainers] = useState<any[]>([]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  // Modals state
  const [isClassModalOpen, setIsClassModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  const [editingClass, setEditingClass] = useState<any | null>(null);
  const [deletingItem, setDeletingItem] = useState<{ type: 'class' | 'schedule', id: string, name: string } | null>(null);

  // Form states
  const [classForm, setClassForm] = useState({ name: '', description: '', capacity: 20 });
  const [scheduleForm, setScheduleForm] = useState({ classId: '', trainerId: '', dayOfWeek: 'MONDAY', startTime: '19:00', endTime: '20:00' });

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setFeedback(null);
    try {
      if (activeTab === 'classes') {
        const classesData = await GymService.getClasses();
        setClasses(classesData);
      } else {
        const [schedulesData, trainersData, classesData] = await Promise.all([
          GymService.getSchedules(),
          GymService.getTrainers(),
          GymService.getClasses() // needed for schedule form
        ]);
        setSchedules(schedulesData);
        setTrainers(trainersData);
        setClasses(classesData);
      }
    } catch (error: any) {
      setFeedback({ type: 'error', message: error.message || 'Gagal memuat data' });
    } finally {
      setIsLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Class actions
  const openAddClass = () => {
    setEditingClass(null);
    setClassForm({ name: '', description: '', capacity: 20 });
    setIsClassModalOpen(true);
  };

  const openEditClass = (cls: any) => {
    setEditingClass(cls);
    setClassForm({ name: cls.name, description: cls.description || '', capacity: cls.capacity });
    setIsClassModalOpen(true);
  };

  const saveClass = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      if (editingClass) {
        await GymService.updateClass(editingClass.id, classForm);
        setFeedback({ type: 'success', message: 'Program kelas berhasil diperbarui' });
      } else {
        await GymService.createClass(classForm);
        setFeedback({ type: 'success', message: 'Program kelas berhasil ditambahkan' });
      }
      setIsClassModalOpen(false);
      fetchData();
    } catch (error: any) {
      setFeedback({ type: 'error', message: error.message || 'Gagal menyimpan program kelas' });
    }
  };

  // Schedule actions
  const openAddSchedule = () => {
    if (classes.length === 0) {
      setFeedback({ type: 'error', message: 'Tidak ada program kelas. Tambahkan program kelas terlebih dahulu.' });
      return;
    }
    if (trainers.length === 0) {
      setFeedback({ type: 'error', message: 'Tidak ada pelatih. Tambahkan pelatih terlebih dahulu.' });
      return;
    }
    setScheduleForm({ 
      classId: classes[0].id, 
      trainerId: trainers[0].id, 
      dayOfWeek: 'MONDAY', 
      startTime: '19:00', 
      endTime: '20:00' 
    });
    setIsScheduleModalOpen(true);
  };

  const saveSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      await GymService.createSchedule(scheduleForm);
      setFeedback({ type: 'success', message: 'Jadwal berhasil ditambahkan' });
      setIsScheduleModalOpen(false);
      fetchData();
    } catch (error: any) {
      setFeedback({ type: 'error', message: error.message || 'Gagal menyimpan jadwal' });
    }
  };

  // Delete actions
  const confirmDelete = (type: 'class' | 'schedule', id: string, name: string) => {
    setDeletingItem({ type, id, name });
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!deletingItem) return;
    setFeedback(null);
    try {
      if (deletingItem.type === 'class') {
        await GymService.deleteClass(deletingItem.id);
        setFeedback({ type: 'success', message: 'Program kelas berhasil dihapus' });
      } else {
        await GymService.deleteSchedule(deletingItem.id);
        setFeedback({ type: 'success', message: 'Jadwal berhasil dihapus' });
      }
      setIsDeleteModalOpen(false);
      fetchData();
    } catch (error: any) {
      setFeedback({ type: 'error', message: error.message || 'Gagal menghapus data' });
    }
  };

  return (
    <DashboardLayout title="Kelola Kelas & Jadwal" subtitle="Atur program kelas kebugaran dan jadwal mingguan pelatih.">
      <div className="space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-heading font-black text-white uppercase tracking-wider">
            Manajemen Kelas
          </h1>
          <p className="text-zinc-400 mt-2 font-mono text-sm">
            KELOLA PROGRAM KELAS DAN JADWAL MINGGUAN
          </p>
        </div>

        {/* Feedback Bar */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`p-4 rounded-lg flex items-center gap-3 border ${
                feedback.type === 'success' 
                  ? 'bg-emerald-950/30 border-emerald-900/50 text-emerald-400' 
                  : 'bg-red-950/30 border-red-900/50 text-red-400'
              }`}
            >
              {feedback.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              <span className="font-mono text-sm">{feedback.message}</span>
              <button onClick={() => setFeedback(null)} className="ml-auto opacity-70 hover:opacity-100">
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-zinc-800 pb-px">
          {[
            { id: 'classes', label: 'Program Kelas', icon: BookOpen },
            { id: 'schedules', label: 'Jadwal Mingguan', icon: Calendar }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`relative px-4 py-3 flex items-center gap-2 font-mono text-sm uppercase tracking-wider transition-colors ${
                activeTab === tab.id ? 'text-gold-400' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="classTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-400"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          
          <div className="p-4 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-900/50">
            <h2 className="font-heading font-bold text-white text-lg">
              {activeTab === 'classes' ? 'Daftar Program Kelas' : 'Daftar Jadwal Kelas'}
            </h2>
            <div className="flex gap-3">
              <button 
                onClick={fetchData}
                className="p-2 text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                title="Refresh"
              >
                <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
              <button
                onClick={activeTab === 'classes' ? openAddClass : openAddSchedule}
                className="flex items-center gap-2 px-4 py-2 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold font-mono text-sm rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>{activeTab === 'classes' ? 'TAMBAH PROGRAM' : 'TAMBAH JADWAL'}</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            {isLoading && (activeTab === 'classes' ? classes.length === 0 : schedules.length === 0) ? (
              <div className="p-12 text-center text-zinc-500 font-mono text-sm flex flex-col items-center">
                <RefreshCw className="w-8 h-8 animate-spin mb-4 text-gold-400 opacity-50" />
                MEMUAT DATA...
              </div>
            ) : activeTab === 'classes' ? (
              // Classes Table
              classes.length === 0 ? (
                <div className="p-12 text-center text-zinc-500 font-mono text-sm">
                  BELUM ADA PROGRAM KELAS
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800 bg-zinc-950/50">
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium">#</th>
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium">NAMA PROGRAM</th>
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium">DESKRIPSI</th>
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium">KAPASITAS</th>
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium">JADWAL AKTIF</th>
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium text-right">AKSI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50">
                    {classes.map((cls, idx) => (
                      <tr key={cls.id} className="hover:bg-zinc-800/40 transition-colors group">
                        <td className="p-4 text-sm font-mono text-zinc-500">{idx + 1}</td>
                        <td className="p-4 text-sm font-bold text-white">{cls.name}</td>
                        <td className="p-4 text-sm text-zinc-400 max-w-xs truncate">
                          {cls.description || '-'}
                        </td>
                        <td className="p-4 text-sm font-mono text-zinc-300">{cls.capacity} pax</td>
                        <td className="p-4 text-sm font-mono text-zinc-300">
                          {cls._count?.schedules || 0}
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => openEditClass(cls)}
                            className="p-2 text-zinc-400 hover:text-gold-400 hover:bg-gold-400/10 rounded transition-colors inline-block"
                            title="Edit"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => confirmDelete('class', cls.id, cls.name)}
                            className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors inline-block"
                            title="Hapus"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
            ) : (
              // Schedules Table
              schedules.length === 0 ? (
                <div className="p-12 text-center text-zinc-500 font-mono text-sm">
                  BELUM ADA JADWAL
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800 bg-zinc-950/50">
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium">#</th>
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium">PROGRAM KELAS</th>
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium">HARI</th>
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium">JAM</th>
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium">PELATIH</th>
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium">PESERTA</th>
                      <th className="p-4 text-xs font-mono tracking-widest text-zinc-500 font-medium text-right">AKSI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50">
                    {schedules.map((schedule, idx) => {
                      const registered = schedule._count?.bookings || 0;
                      const capacity = schedule.class?.capacity || 0;
                      const isFull = registered >= capacity;
                      
                      return (
                        <tr key={schedule.id} className="hover:bg-zinc-800/40 transition-colors group">
                          <td className="p-4 text-sm font-mono text-zinc-500">{idx + 1}</td>
                          <td className="p-4 text-sm font-bold text-white">{schedule.class?.name}</td>
                          <td className="p-4 text-sm font-mono text-zinc-300 uppercase">
                            {DAYS_MAP[schedule.dayOfWeek] || schedule.dayOfWeek}
                          </td>
                          <td className="p-4 text-sm font-mono text-zinc-300">
                            {schedule.startTime} - {schedule.endTime}
                          </td>
                          <td className="p-4 text-sm text-zinc-300">
                            {schedule.trainer?.fullName}
                          </td>
                          <td className="p-4 text-sm font-mono text-zinc-400 flex items-center gap-2">
                            <span className={isFull ? 'text-red-400' : 'text-emerald-400'}>
                              {registered}/{capacity}
                            </span>
                            {isFull && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-950/50 border border-red-900/50 text-red-400">
                                PENUH
                              </span>
                            )}
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => confirmDelete('schedule', schedule.id, `${schedule.class?.name} (${DAYS_MAP[schedule.dayOfWeek] || schedule.dayOfWeek})`)}
                              className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors inline-block"
                              title="Hapus"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )
            )}
          </div>
        </div>
      </div>

      {/* Add/Edit Class Modal */}
      <Modal
        isOpen={isClassModalOpen}
        onClose={() => setIsClassModalOpen(false)}
        title={editingClass ? 'EDIT PROGRAM KELAS' : 'TAMBAH PROGRAM KELAS'}
      >
        <form onSubmit={saveClass} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1">NAMA PROGRAM *</label>
            <input
              type="text"
              required
              value={classForm.name}
              onChange={e => setClassForm({ ...classForm, name: e.target.value })}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors"
              placeholder="Contoh: Yoga Dasar"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1">DESKRIPSI</label>
            <textarea
              rows={3}
              value={classForm.description}
              onChange={e => setClassForm({ ...classForm, description: e.target.value })}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors resize-none"
              placeholder="Deskripsi program kelas..."
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1">KAPASITAS MAKSIMUM *</label>
            <input
              type="number"
              required
              min={1}
              value={classForm.capacity}
              onChange={e => setClassForm({ ...classForm, capacity: parseInt(e.target.value) || 0 })}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors font-mono"
            />
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsClassModalOpen(false)}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-mono text-sm rounded-lg transition-colors"
            >
              BATAL
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold font-mono text-sm rounded-lg transition-colors"
            >
              SIMPAN
            </button>
          </div>
        </form>
      </Modal>

      {/* Add Schedule Modal */}
      <Modal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        title="TAMBAH JADWAL BARU"
      >
        <form onSubmit={saveSchedule} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1">PROGRAM KELAS *</label>
            <select
              required
              value={scheduleForm.classId}
              onChange={e => setScheduleForm({ ...scheduleForm, classId: e.target.value })}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors appearance-none"
            >
              {classes.map(cls => (
                <option key={cls.id} value={cls.id}>{cls.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1">PELATIH *</label>
            <select
              required
              value={scheduleForm.trainerId}
              onChange={e => setScheduleForm({ ...scheduleForm, trainerId: e.target.value })}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors appearance-none"
            >
              {trainers.map(t => (
                <option key={t.id} value={t.id}>{t.fullName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1">HARI *</label>
            <select
              required
              value={scheduleForm.dayOfWeek}
              onChange={e => setScheduleForm({ ...scheduleForm, dayOfWeek: e.target.value })}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors appearance-none font-mono uppercase"
            >
              {Object.entries(DAYS_MAP).map(([key, value]) => (
                <option key={key} value={key}>{value}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">JAM MULAI *</label>
              <input
                type="time"
                required
                value={scheduleForm.startTime}
                onChange={e => setScheduleForm({ ...scheduleForm, startTime: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors font-mono"
                style={{ colorScheme: 'dark' }}
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">JAM SELESAI *</label>
              <input
                type="time"
                required
                value={scheduleForm.endTime}
                onChange={e => setScheduleForm({ ...scheduleForm, endTime: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-white focus:border-gold-400 focus:outline-none transition-colors font-mono"
                style={{ colorScheme: 'dark' }}
              />
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsScheduleModalOpen(false)}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-mono text-sm rounded-lg transition-colors"
            >
              BATAL
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold font-mono text-sm rounded-lg transition-colors"
            >
              SIMPAN
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="KONFIRMASI HAPUS"
      >
        <div className="space-y-4">
          <div className="p-4 bg-red-950/30 border border-red-900/50 rounded-lg flex gap-3 text-red-400">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm">
              Apakah Anda yakin ingin menghapus {deletingItem?.type === 'class' ? 'program kelas' : 'jadwal'} <strong className="font-bold">{deletingItem?.name}</strong>? Tindakan ini tidak dapat dibatalkan.
            </p>
          </div>
          <div className="pt-2 flex justify-end gap-3">
            <button
              onClick={() => setIsDeleteModalOpen(false)}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-mono text-sm rounded-lg transition-colors"
            >
              BATAL
            </button>
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-500 hover:bg-red-400 text-white font-bold font-mono text-sm rounded-lg transition-colors"
            >
              HAPUS
            </button>
          </div>
        </div>
      </Modal>

    </DashboardLayout>
  );
};
