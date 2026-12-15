import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Menu, X, Dumbbell, LogOut, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'ADMIN':
        return '/dashboard/admin';
      case 'STAFF':
        return '/dashboard/staff';
      case 'TRAINER':
        return '/dashboard/trainer';
      case 'MEMBER':
      default:
        return '/dashboard/member';
    }
  };

  const navLinks = [
    { label: 'Tentang Kami', path: '/about' },
    { label: 'Jadwal Kelas', path: '/classes' },
    { label: 'Trainer', path: '/trainers' },
    { label: 'Fasilitas', path: '/facilities' },
    { label: 'Membership', path: '/pricing' },
    { label: 'Kontak', path: '/contact' },
  ];

  return (
    <>
      {/* Top Technical Status Header */}
      <div className="bg-zinc-950 border-b border-zinc-900 px-6 py-2 text-[11px] font-mono tracking-wider text-zinc-400 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-zinc-200 font-semibold uppercase">CLUBHOUSE OPEN</span>
          </span>
          <span className="text-zinc-700">/</span>
          <span className="hidden sm:inline text-zinc-400">05:30 — 23:00 WIB</span>
          <span className="text-zinc-700 hidden sm:inline">/</span>
          <span className="hidden md:inline text-zinc-400">JAKARTA PUSAT</span>
        </div>

        <div className="flex items-center space-x-4 text-zinc-400">
          <span className="hidden sm:inline">PERFORMANCE • RECOVERY • HYPERTROPHY</span>
          <span className="text-gold-400 font-semibold">SUDIRMAN KAV. 88</span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gold-400 text-zinc-950 rounded-md flex items-center justify-center font-bold shadow-lg shadow-gold-400/20 transition-all duration-300 group-hover:scale-105 group-hover:bg-gold-300">
                <Dumbbell className="h-5 w-5 text-zinc-950" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-black text-2xl tracking-tighter text-white uppercase leading-none">
                  KINETIC<span className="text-gold-400">.</span>
                </span>
                <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-400 uppercase mt-0.5">
                  Athletic Club
                </span>
              </div>
            </Link>

            {/* Desktop Nav Items */}
            <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium">
              {navLinks.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative py-1.5 transition-colors ${
                      active
                        ? 'text-gold-400 font-bold'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-400"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Right CTA */}
            <div className="hidden lg:flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <Link
                    to={getDashboardLink()}
                    className="px-4 py-2 bg-zinc-900/90 hover:bg-zinc-800 text-white rounded-md border border-zinc-700 text-sm font-semibold transition flex items-center space-x-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-gold-400"></span>
                    <span>Dashboard [{user.role}]</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-red-400 rounded-md border border-zinc-800 transition"
                    title="Logout"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link
                    to="/login"
                    className="text-sm font-semibold text-zinc-300 hover:text-white px-4 py-2 transition"
                  >
                    Masuk Portal
                  </Link>
                  <Link
                    to="/pricing"
                    className="group relative inline-flex items-center space-x-1.5 px-5 py-2.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 text-sm font-bold rounded-md shadow-md shadow-gold-400/20 transition-all duration-200 overflow-hidden"
                  >
                    <span>Daftar Membership</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 rounded-md bg-zinc-900 text-zinc-200 border border-zinc-800"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-zinc-950 border-b border-zinc-800 px-6 py-6 space-y-4 overflow-y-auto max-h-[calc(100vh-5rem)]"
            >
              <div className="space-y-2">
                {navLinks.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="block text-base font-medium text-zinc-200 hover:text-gold-400 py-2 border-b border-zinc-900"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="pt-4 space-y-3">
                {user ? (
                  <div className="space-y-2">
                    <Link
                      to={getDashboardLink()}
                      onClick={() => setIsOpen(false)}
                      className="w-full block text-center py-3 bg-gold-400 text-zinc-950 font-bold rounded-md text-sm"
                    >
                      Buka Dashboard ({user.role})
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                      className="w-full py-2.5 text-center bg-zinc-900 text-red-400 font-semibold text-sm rounded-md border border-zinc-800"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="py-3 text-center bg-zinc-900 text-white border border-zinc-700 rounded-md text-sm font-semibold"
                    >
                      Masuk Portal
                    </Link>
                    <Link
                      to="/pricing"
                      onClick={() => setIsOpen(false)}
                      className="py-3 text-center bg-gold-400 text-zinc-950 font-bold rounded-md text-sm shadow-md shadow-gold-400/20"
                    >
                      Daftar Member
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
