import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 text-zinc-400">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1 */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gold-400 rounded flex items-center justify-center text-zinc-950 font-bold">
                <Dumbbell className="h-5 w-5 text-zinc-950" />
              </div>
              <span className="font-heading font-bold text-xl text-white">
                KINETIC<span className="text-gold-400">.</span>
              </span>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed font-sans">
              Pusat kebugaran performa tinggi dengan fasilitas angkat beban lengkap, kelas kebugaran, dan pemulihan sauna.
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">
              Navigasi
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-gold-400 transition">Tentang Kami</Link></li>
              <li><Link to="/classes" className="hover:text-gold-400 transition">Jadwal Kelas</Link></li>
              <li><Link to="/trainers" className="hover:text-gold-400 transition">Personal Trainer</Link></li>
              <li><Link to="/facilities" className="hover:text-gold-400 transition">Fasilitas Gym</Link></li>
              <li><Link to="/pricing" className="hover:text-gold-400 transition">Paket Membership</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">
              Jam Buka
            </h4>
            <div className="space-y-1 text-sm text-zinc-300">
              <p>Senin — Jumat: 05:30 — 23:00 WIB</p>
              <p>Sabtu — Minggu: 06:30 — 21:00 WIB</p>
              <p className="text-xs text-gold-400 pt-1">Sauna & recovery buka sepanjang jam operasional</p>
            </div>
          </div>

          {/* Col 4 */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">
              Alamat
            </h4>
            <div className="space-y-1 text-sm text-zinc-300">
              <p>Kinetic Building, Lantai 3–5</p>
              <p>Jl. Jenderal Sudirman Kav. 88, Jakarta</p>
              <p className="pt-1 text-zinc-400">Telp: (021) 5500-890</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Kinetic Athletic Club. Hak cipta dilindungi.</p>
          <p className="text-gold-400/80">Kebugaran & Performa Tinggi</p>
        </div>
      </div>
    </footer>
  );
};
