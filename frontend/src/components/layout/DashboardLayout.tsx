import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Menu, X, LogOut, Dumbbell, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
          { name: 'Ringkasan', path: `/dashboard/${user.role.toLowerCase()}` },
          { name: 'Check-in Absensi', path: '/dashboard/staff' },
          { name: 'Kelola Member', path: '/dashboard/manage/members' },
          { name: 'Kelola Paket', path: '/dashboard/manage/plans' },
          { name: 'Kelola Kelas', path: '/dashboard/manage/classes' },
          { name: 'Pembayaran', path: '/dashboard/manage/payments' },
        ];
      case 'TRAINER':
        return [
          { name: 'Roster Kelas', path: '/dashboard/trainer' },
          { name: 'Kelas', path: '/classes' },
          { name: 'Fasilitas', path: '/facilities' },
        ];
      case 'MEMBER':
      default:
        return [
          { name: 'Member', path: '/dashboard/member' },
          { name: 'Booking', path: '/classes' },
          { name: 'Paket', path: '/pricing' },
          { name: 'Fasilitas', path: '/facilities' },
        ];
    }
  };

  const navLinks = getNavLinks();

  // Tutup drawer otomatis saat route berpindah di mobile
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Tutup drawer dengan tombol Escape & kunci scroll background saat drawer terbuka
  useEffect(() => {
    if (!sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sidebarOpen]);

  return (
    <div className="dashboard-shell min-h-screen bg-zinc-950 text-zinc-100 flex flex-col overflow-x-hidden selection:bg-gold-400 selection:text-zinc-950">
      {/* Top Bar */}
      <div className="sticky top-0 z-30 bg-zinc-900/95 backdrop-blur border-b border-zinc-800 px-4 sm:px-6 py-3 flex items-center justify-between gap-3 text-sm">
        <div className="flex items-center space-x-3 sm:space-x-4 min-w-0">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka menu navigasi"
            className="lg:hidden p-2 -ml-1 rounded-md bg-zinc-950 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 transition"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <span className="w-2.5 h-2.5 bg-gold-400 rounded-full"></span>
            <span className="text-white font-bold">KINETIC</span>
          </Link>
          <span className="text-zinc-700 hidden sm:inline">|</span>
          <span className="hidden sm:inline text-zinc-300">
            Peran: <strong className="text-gold-400 font-semibold">[{user?.role}]</strong>
          </span>
        </div>

        <div className="flex items-center space-x-3 sm:space-x-4 min-w-0">
          <span className="text-zinc-400 truncate max-w-[150px] sm:max-w-none">
            <span className="hidden sm:inline">Akun: </span>
            <strong className="text-zinc-200">{user?.email}</strong>
          </span>
          <Link to="/" className="text-gold-400 hover:text-gold-300 font-semibold hidden sm:inline underline flex-shrink-0">
            Website Publik
          </Link>
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-72 max-w-[85vw] bg-zinc-950 border-r border-zinc-800 p-6 flex flex-col justify-between h-full overflow-y-auto"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <Link to="/" onClick={() => setSidebarOpen(false)} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gold-400 rounded flex items-center justify-center text-zinc-950">
                      <Dumbbell className="h-5 w-5 text-zinc-950" />
                    </div>
                    <span className="font-heading font-bold text-xl text-white">
                      KINETIC<span className="text-gold-400">.</span>
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    aria-label="Tutup menu navigasi"
                    className="p-2 rounded-md bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Profile Summary */}
                <div className="p-4 border border-zinc-800 bg-zinc-900 rounded-lg space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-zinc-500 font-medium">Pengguna</p>
                    <span className="text-[11px] font-semibold text-gold-400">[{user?.role}]</span>
                  </div>
                  <p className="font-bold text-sm text-white truncate">
                    {user?.member?.fullName || user?.trainer?.fullName || user?.email?.split('@')[0] || 'User'}
                  </p>
                  <p className="text-xs text-emerald-400 font-medium">Aktif</p>
                </div>

                {/* Navigation Links */}
                <nav className="space-y-1">
                  <p className="text-xs text-zinc-500 font-medium px-3 mb-2">Menu</p>
                  {navLinks.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setSidebarOpen(false)}
                        className={`w-full block px-3 py-2.5 text-sm font-semibold rounded-lg transition ${
                          isActive
                            ? 'border-l-2 border-gold-400 bg-zinc-800/50 text-gold-300 font-semibold'
                            : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-zinc-800 space-y-2">
                <Link
                  to="/"
                  onClick={() => setSidebarOpen(false)}
                  className="w-full py-2.5 px-3 rounded-lg border border-zinc-800 bg-zinc-900/60 text-gold-400 hover:bg-zinc-900 text-sm font-semibold transition flex items-center justify-between"
                >
                  <span>Website Publik</span>
                  <ExternalLink className="h-4 w-4" />
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 px-3 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-red-400 hover:border-red-900 text-sm font-semibold transition flex items-center justify-between"
                >
                  <span>Keluar Akun</span>
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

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
              <p className="text-xs text-zinc-500 font-medium">Pengguna</p>
              <p className="font-bold text-sm text-white truncate">
                {user?.member?.fullName || user?.trainer?.fullName || user?.email.split('@')[0]}
              </p>
              <p className="text-xs text-emerald-400 font-medium">Aktif</p>
            </div>

            {/* Navigation Links */}
            <nav className="space-y-1">
              <p className="text-xs text-zinc-500 font-medium px-3 mb-2">
                Menu
              </p>
              {navLinks.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`w-full block px-3 py-2.5 text-sm font-semibold rounded-lg transition ${
                      isActive
                        ? 'border-l-2 border-gold-400 bg-zinc-800/50 text-gold-300 font-semibold'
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
          <header className="p-4 sm:p-6 lg:p-8 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div>
              <h1 className="font-heading text-xl sm:text-3xl font-semibold text-white">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  {subtitle}
                </p>
              )}
            </div>

            <div className="text-xs sm:text-sm text-zinc-400 font-medium">
              {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </header>

          <main className="p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};
