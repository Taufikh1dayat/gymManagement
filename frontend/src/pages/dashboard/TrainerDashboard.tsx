import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';

export const TrainerDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout
      title="Jadwal Melatih & Daftar Peserta"
      subtitle="Pantau agenda sesi kelas hari ini, kuota yang terisi, dan daftar nama atlet/member."
    >
      <div className="space-y-8 max-w-6xl">
        {/* BANNER UTAMA */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="text-xs text-orange-400 font-bold uppercase tracking-wider block mb-1">
              PELATIH: {user?.trainer?.specialization || 'STRENGTH & BIOMECHANICS'}
            </span>
            <h2 className="font-heading text-3xl font-bold uppercase text-white">
              Coach {user?.trainer?.fullName || user?.email.split('@')[0]}
            </h2>
            <p className="text-sm text-zinc-300 mt-1">
              2 Jadwal kelas grup hari ini • 1 Sesi privat member
            </p>
          </div>

          <div className="text-sm text-zinc-300 border border-zinc-800 p-4 bg-zinc-950 rounded-lg">
            <span className="block text-xs text-zinc-400 font-medium">SESI BERIKUTNYA</span>
            <span className="font-heading text-xl font-bold text-white">19:00 WIB (Dalam 2 Jam)</span>
          </div>
        </div>

        {/* DAFTAR KELAS HARI INI */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Sesi 01 */}
          <div className="border-2 border-orange-500 bg-zinc-900 rounded-lg p-8 space-y-6 shadow-lg shadow-orange-500/10">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs text-orange-400 font-bold block">SESI 01 // HARI INI 19:00 WIB</span>
                <h3 className="font-heading text-2xl font-bold text-white mt-1">
                  Power Hypertrophy & Strength
                </h3>
                <p className="text-sm text-zinc-400 mt-0.5">
                  Lokasi: Studio Utama (Lantai 2)
                </p>
              </div>

              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase rounded">
                Pendaftaran Buka
              </span>
            </div>

            {/* Kapasitas */}
            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-lg text-sm flex justify-between items-center">
              <span>Peserta Terdaftar: <strong className="text-white">12 dari 15 Kuota</strong></span>
              <span className="text-emerald-400 font-bold">(Sisa 3 Tempat)</span>
            </div>

            {/* Peserta */}
            <div className="space-y-3">
              <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider block">
                Daftar Peserta yang Terkonfirmasi:
              </span>
              <div className="space-y-2 text-sm">
                {[
                  { name: 'Andi Pratama', tier: 'Monthly Bronze', status: 'Hadir' },
                  { name: 'Kevin Sanjaya', tier: 'Quarterly Silver', status: 'Hadir' },
                  { name: 'Marcus Gideon', tier: 'Annual Gold VIP', status: 'Hadir' },
                  { name: 'Alexander Pratama', tier: 'Monthly Bronze', status: 'Hadir' },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex justify-between items-center">
                    <div>
                      <span className="font-bold text-white block">{idx + 1}. {item.name}</span>
                      <span className="text-xs text-zinc-400">{item.tier}</span>
                    </div>
                    <span className="text-emerald-400 text-xs font-semibold">Terkonfirmasi</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sesi 02 */}
          <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-8 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs text-zinc-400 font-bold block">SESI 02 // RABU 08:00 WIB</span>
                <h3 className="font-heading text-2xl font-bold text-white mt-1">
                  Vinyasa Flow & Mobility
                </h3>
                <p className="text-sm text-zinc-400 mt-0.5">
                  Lokasi: Studio Yoga (Lantai 3)
                </p>
              </div>

              <span className="px-3 py-1 bg-zinc-800 text-zinc-300 text-xs font-bold uppercase rounded">
                Mendatang
              </span>
            </div>

            {/* Kapasitas */}
            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-lg text-sm flex justify-between items-center">
              <span>Peserta Terdaftar: <strong className="text-white">14 dari 20 Kuota</strong></span>
              <span className="text-emerald-400 font-bold">(Sisa 6 Tempat)</span>
            </div>

            <div className="p-6 border border-dashed border-zinc-800 bg-zinc-950 rounded-lg text-sm text-zinc-400 leading-relaxed">
              Catatan pemanasan pelatih: Berikan fokus ekstra pada mobilitas sendi bahu dan peregangan pinggul sebelum transisi gerakan flow.
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
