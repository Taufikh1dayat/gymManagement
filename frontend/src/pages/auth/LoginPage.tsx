import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import { ArrowLeft, Dumbbell, Lock, Mail, ArrowRight } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      if (response.data.success) {
        const { token, user } = response.data.data;
        login(token, user);

        if (from) {
          navigate(from, { replace: true });
        } else {
          switch (user.role) {
            case 'ADMIN':
              navigate('/dashboard/admin', { replace: true });
              break;
            case 'STAFF':
              navigate('/dashboard/staff', { replace: true });
              break;
            case 'TRAINER':
              navigate('/dashboard/trainer', { replace: true });
              break;
            case 'MEMBER':
            default:
              navigate('/dashboard/member', { replace: true });
              break;
          }
        }
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || 'Email atau password yang Anda masukkan salah.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col lg:flex-row selection:bg-gold-400 selection:text-zinc-950">
      {/* Left Column */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-zinc-900 border-r border-zinc-800 p-12 flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
            alt="Kinetic Gym"
            className="w-full h-full object-cover filter grayscale contrast-125 opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"></div>
        </div>

        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center space-x-2 text-zinc-300 hover:text-white text-sm font-semibold transition">
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-md space-y-4">
          <div className="w-12 h-12 bg-gold-400 text-zinc-950 rounded-lg flex items-center justify-center shadow-md shadow-gold-400/20">
            <Dumbbell className="h-7 w-7 text-zinc-950" />
          </div>
          <h2 className="font-heading text-4xl font-bold uppercase text-white leading-tight">
            Portal Digital Member & Admin
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed font-sans">
            Masuk untuk mengecek kartu member digital, booking kelas kebugaran, melihat sisa masa aktif, dan riwayat absensi Anda.
          </p>
        </div>

        <div className="relative z-10 text-xs text-zinc-400">
          Kinetic Athletic Performance Management System
        </div>
      </div>

      {/* Right Form Column */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-16">
        <div className="max-w-md w-full mx-auto space-y-6">
          <div>
            <div className="lg:hidden mb-6">
              <Link to="/" className="inline-flex items-center space-x-2 text-zinc-400 hover:text-white text-sm font-semibold">
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali ke Beranda</span>
              </Link>
            </div>
            <h1 className="font-heading text-3xl font-bold text-white">
              Masuk ke Akun Anda
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Belum punya akun?{' '}
              <Link to="/register" className="text-gold-400 font-semibold hover:underline">
                Daftar member baru
              </Link>
            </p>
          </div>

          {error && (
            <div className="p-4 rounded-lg bg-red-950/60 border border-red-900 text-red-300 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Alamat Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@gym.com"
                  className="w-full bg-zinc-900 border border-zinc-700 pl-10 pr-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-zinc-900 border border-zinc-700 pl-10 pr-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 text-sm font-bold rounded-lg shadow-md shadow-gold-400/20 transition duration-150 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <span>{loading ? 'Memverifikasi...' : 'Masuk Sekarang'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick Demo Credentials */}
          <div className="pt-6 border-t border-zinc-800 space-y-3">
            <span className="text-xs font-semibold text-zinc-400 block">
              Klik untuk Coba Akun Demo:
            </span>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <button
                type="button"
                onClick={() => fillDemo('admin@gym.com', 'admin123')}
                className="p-3 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-gold-400 transition text-left"
              >
                <strong className="text-gold-400 block">Admin</strong>
                <span className="text-xs text-zinc-400">admin@gym.com</span>
              </button>

              <button
                type="button"
                onClick={() => fillDemo('staff@gym.com', 'staff123')}
                className="p-3 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-blue-400 transition text-left"
              >
                <strong className="text-blue-400 block">Staff / Resepsionis</strong>
                <span className="text-xs text-zinc-400">staff@gym.com</span>
              </button>

              <button
                type="button"
                onClick={() => fillDemo('trainer1@gym.com', 'trainer123')}
                className="p-3 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-emerald-400 transition text-left"
              >
                <strong className="text-emerald-400 block">Trainer</strong>
                <span className="text-xs text-zinc-400">trainer1@gym.com</span>
              </button>

              <button
                type="button"
                onClick={() => fillDemo('member@gym.com', 'member123')}
                className="p-3 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-purple-400 transition text-left"
              >
                <strong className="text-purple-400 block">Member Gym</strong>
                <span className="text-xs text-zinc-400">member@gym.com</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
