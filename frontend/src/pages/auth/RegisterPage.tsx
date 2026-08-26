import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import { ArrowLeft, Dumbbell, ArrowRight } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    emergencyContact: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await api.post('/auth/register', formData);
      if (response.data.success) {
        const { token, user } = response.data.data;
        login(token, user);
        navigate('/dashboard/member', { replace: true });
      }
    } catch (err: any) {
      console.error('Register error:', err);
      setError(err.response?.data?.message || 'Registrasi gagal. Silakan periksa kembali data yang dimasukkan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col lg:flex-row selection:bg-gold-400 selection:text-zinc-950">
      {/* Left Column */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-zinc-900 border-r border-zinc-800 p-12 flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2070&auto=format&fit=crop"
            alt="Kinetic Training Ground"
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
            Daftar Keanggotaan Member
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed font-sans">
            Dapatkan akses penuh ke area angkat beban, kelas kebugaran, fasilitas pemulihan sauna, dan kartu akses digital Anda.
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
              Pendaftaran Member Baru
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Sudah memiliki akun?{' '}
              <Link to="/login" className="text-gold-400 font-semibold hover:underline">
                Masuk di sini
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
              <label className="block text-sm font-medium text-zinc-300 mb-1">
                Nama Lengkap *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Alexander Pratama"
                className="w-full bg-zinc-900 border border-zinc-700 px-4 py-2.5 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@domain.com"
                  className="w-full bg-zinc-900 border border-zinc-700 px-4 py-2.5 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Minimal 6 karakter"
                  className="w-full bg-zinc-900 border border-zinc-700 px-4 py-2.5 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1">
                  Nomor WhatsApp
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="0812 0000 0000"
                  className="w-full bg-zinc-900 border border-zinc-700 px-4 py-2.5 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1">
                  Kontak Darurat
                </label>
                <input
                  type="text"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  placeholder="08561122 (Keluarga)"
                  className="w-full bg-zinc-900 border border-zinc-700 px-4 py-2.5 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1">
                Alamat Domisili
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Jl. Sudirman No. 42, Jakarta Selatan"
                className="w-full bg-zinc-900 border border-zinc-700 px-4 py-2.5 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 text-sm font-bold rounded-lg shadow-md shadow-gold-400/20 transition duration-150 flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>{loading ? 'Memproses Pendaftaran...' : 'Daftar Sekarang'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
