import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-zinc-950 border-t border-zinc-900 text-zinc-400 overflow-hidden">
      {/* Subtle Background Outline Brand Watermark */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 pointer-events-none select-none text-stroke-watermark font-heading font-black text-[15vw] leading-none whitespace-nowrap opacity-30 z-0">
        KINETIC CLUB
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-zinc-900">
          {/* Col 1 - Brand Manifesto (5 cols) */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-gold-400 text-zinc-950 rounded-md flex items-center justify-center font-bold shadow-md shadow-gold-400/20">
                <Dumbbell className="h-5 w-5 text-zinc-950" />
              </div>
              <span className="font-heading font-black text-2xl tracking-tighter text-white uppercase">
                KINETIC<span className="text-gold-400">.</span>
              </span>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed font-sans max-w-md">
              Klub kebugaran dan pemulihan atletik swasta di kawasan pusat Jakarta. Dirancang untuk individu yang menuntut standar tertinggi dalam kekuatan fisik, biomekanika gerak, dan regenerasi seluler.
            </p>

            <div className="pt-2 flex items-center space-x-3 text-xs font-mono text-zinc-300">
              <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">
                LAT: -6.2088° S
              </span>
              <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">
                LONG: 106.8456° E
              </span>
            </div>
          </div>

          {/* Col 2 - Navigation (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-white">
              Eksplorasi
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-gold-400 transition-colors inline-flex items-center space-x-1 group">
                  <span>Tentang Kami</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/classes" className="hover:text-gold-400 transition-colors inline-flex items-center space-x-1 group">
                  <span>Jadwal Kelas</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/trainers" className="hover:text-gold-400 transition-colors inline-flex items-center space-x-1 group">
                  <span>Personal Trainer</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-gold-400 transition-colors inline-flex items-center space-x-1 group">
                  <span>Fasilitas Clubhouse</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-gold-400 transition-colors inline-flex items-center space-x-1 group">
                  <span>Paket Membership</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 - Operations (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-white">
              Jam Operasional
            </h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-zinc-200 font-semibold">Senin — Jumat</p>
                <p className="text-xs text-zinc-400 font-mono">05:30 — 23:00 WIB</p>
              </div>
              <div>
                <p className="text-zinc-200 font-semibold">Sabtu — Minggu & Hari Libur</p>
                <p className="text-xs text-zinc-400 font-mono">06:30 — 21:00 WIB</p>
              </div>
              <div className="pt-1 text-xs text-gold-400/90 font-mono">
                Hydrotherapy & Sauna aktif sepanjang jam operasional.
              </div>
            </div>
          </div>

          {/* Col 4 - Location (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-white">
              Clubhouse
            </h4>
            <div className="space-y-2 text-sm text-zinc-400 leading-relaxed">
              <p className="text-zinc-200 font-semibold">Kinetic Tower</p>
              <p>Lantai 3–5, Jl. Jend. Sudirman Kav. 88, Jakarta Selatan 12930</p>
              <p className="pt-2 font-mono text-xs text-zinc-300">T: (021) 5500-890</p>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <p>© {new Date().getFullYear()} KINETIC ATHLETIC CLUB INDONESIA. SELURUH HAK DILINDUNGI.</p>
          <div className="flex items-center space-x-6 text-zinc-300">
            <span>KEBIJAKAN PRIVASI</span>
            <span>SYARAT KEANGGOTAAN</span>
            <span className="text-gold-400 font-bold">EDISI 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
