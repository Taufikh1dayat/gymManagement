import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Menu, X, Dumbbell, LogOut } from 'lucide-react';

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
    <header className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gold-400 text-zinc-950 rounded-lg flex items-center justify-center font-bold shadow-md shadow-gold-400/20 transition-transform group-hover:scale-105">
              <Dumbbell className="h-6 w-6 text-zinc-950" />
            </div>
            <span className="font-heading font-bold text-2xl tracking-tight text-white">
              KINETIC<span className="text-gold-400">.</span>
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium">
            {navLinks.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`transition-colors py-1 ${
                    active
                      ? 'text-gold-400 font-bold border-b-2 border-gold-400'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {item.label}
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
                  className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg border border-zinc-700 text-sm font-semibold transition flex items-center space-x-2"
                >
                  <span className="w-2 h-2 rounded-full bg-gold-400"></span>
                  <span>Dashboard {user.role}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-red-400 rounded-lg border border-zinc-800 transition"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-sm font-semibold text-zinc-300 hover:text-white px-4 py-2.5 rounded-lg transition"
                >
                  Masuk
                </Link>
                <Link
                  to="/pricing"
                  className="px-5 py-2.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 text-sm font-bold rounded-lg shadow-md shadow-gold-400/20 transition"
                >
                  Daftar Member
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-zinc-900 text-zinc-200 border border-zinc-800"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-zinc-950 border-b border-zinc-800 px-6 py-6 space-y-4">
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
                  className="w-full block text-center py-3 bg-gold-400 text-zinc-950 font-bold rounded-lg text-sm"
                >
                  Dashboard ({user.role})
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="w-full py-2.5 text-center bg-zinc-900 text-red-400 font-semibold text-sm rounded-lg border border-zinc-800"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="py-3 text-center bg-zinc-900 text-white border border-zinc-700 rounded-lg text-sm font-semibold"
                >
                  Masuk
                </Link>
                <Link
                  to="/pricing"
                  onClick={() => setIsOpen(false)}
                  className="py-3 text-center bg-gold-400 text-zinc-950 font-bold rounded-lg text-sm shadow-md shadow-gold-400/20"
                >
                  Daftar Member
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
