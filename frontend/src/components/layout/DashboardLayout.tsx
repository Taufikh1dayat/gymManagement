import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Menu, X, LogOut, Dumbbell } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, title, subtitle }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavLinks = () => {
    if (!user) return [];

    switch (user.role) {
      case 'ADMIN':
      case 'STAFF':
        return [
          { name: 'Ringkasan & Keuangan', path: `/dashboard/${user.role.toLowerCase()}` },
          { name: 'Absensi Resepsionis', path: '/dashboard/staff' },
          { name: 'Data Member & Kontrak', path: '/dashboard/admin' },
          { name: 'Jadwal Kelas Gym', path: '/classes' },
          { name: 'Paket Membership', path: '/pricing' },
        ];
      case 'TRAINER':
        return [
          { name: 'Jadwal Melatih & Roster', path: '/dashboard/trainer' },
          { name: 'Jadwal Kelas Gym', path: '/classes' },
          { name: 'Fasilitas Gym', path: '/facilities' },
        ];
      case 'MEMBER':
      default:
        return [
          { name: 'Kartu Member & Sesi', path: '/dashboard/member' },
          { name: 'Booking Kelas', path: '/classes' },
          { name: 'Paket Membership', path: '/pricing' },
          { name: 'Fasilitas Gym', path: '/facilities' },
        ];
    }
  };

  const navLinks = getNavLinks();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col selection:bg-gold-400 selection:text-zinc-950">
      {/* Top Bar */}
      <div className="bg-zinc-900 border-b border-zinc-800 px-6 py-3 flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 bg-gold-400 rounded-full"></span>
            <span className="text-white font-bold">KINETIC OS</span>
          </span>
          <span className="text-zinc-700 hidden sm:inline">|</span>
          <span className="hidden sm:inline text-zinc-300">
            Peran: <strong className="text-gold-400 font-semibold">[{user?.role}]</strong>
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-zinc-400">Akun: <strong className="text-zinc-200">{user?.email}</strong></span>
          <Link to="/" className="text-gold-400 hover:text-gold-300 font-semibold hidden sm:inline underline">
            Website Publik
          </Link>
        </div>
      </div>

      <div className="flex-1 flex min-h-[calc(100vh-49px)]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col w-64 bg-zinc-950 border-r border-zinc-800 p-6 justify-between flex-shrink-0">
          <div className="space-y-6">
            {/* Brand */}
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gold-400 rounded flex items-center justify-center text-zinc-950">
                <Dumbbell className="h-5 w-5 text-zinc-950" />
              </div>
              <span className="font-heading font-bold text-xl text-white">
                KINETIC<span className="text-gold-400">.</span>
              </span>
            </Link>

            {/* Profile Summary */}
            <div className="p-4 border border-zinc-800 bg-zinc-900 rounded-lg space-y-1">
              <p className="text-xs text-zinc-400 font-semibold uppercase">Nama Pengguna</p>
              <p className="font-bold text-sm text-white truncate">
                {user?.member?.fullName || user?.trainer?.fullName || user?.email.split('@')[0]}
              </p>
              <p className="text-xs text-emerald-400 font-medium">Status: Aktif</p>
            </div>

            {/* Navigation Links */}
            <nav className="space-y-1">
              <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider px-3 mb-2">
                Menu Utama
              </p>
              {navLinks.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`w-full block px-3 py-2.5 text-sm font-semibold rounded-lg transition ${
                      isActive
                        ? 'bg-gold-400 text-zinc-950 font-bold shadow-md'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer */}
          <div className="pt-4 border-t border-zinc-800">
            <button
              onClick={handleLogout}
              className="w-full py-2.5 px-3 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-red-400 hover:border-red-900 text-sm font-semibold transition flex items-center justify-between"
            >
              <span>Keluar Akun</span>
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-zinc-950">
          <header className="p-6 sm:p-8 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-heading text-2xl sm:text-3xl font-bold uppercase text-white">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-zinc-400 mt-1">
                  {subtitle}
                </p>
              )}
            </div>

            <div className="text-sm text-zinc-400 font-medium">
              {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </header>

          <main className="p-6 sm:p-8 flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};
