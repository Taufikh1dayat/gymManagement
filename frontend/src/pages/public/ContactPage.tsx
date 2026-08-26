import React, { useState } from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'MEMBERSHIP',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', interest: 'MEMBERSHIP', message: '' });
    }, 4000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-gold-400 selection:text-zinc-950">
      <Navbar />

      <main className="flex-1 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mb-14">
            <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white">
              Hubungi & Jadwalkan Kunjungan
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Silakan hubungi kami untuk informasi membership, konsultasi pelatih privat, atau jadwalkan uji coba fasilitas gym secara langsung.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Info Columns */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-zinc-800 p-8 bg-zinc-900 rounded-lg space-y-6">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-gold-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-white text-base">Lokasi Clubhouse</h4>
                    <p className="text-sm text-zinc-300 mt-1 leading-relaxed">
                      Kinetic Building, Lantai 3–5<br />
                      Jl. Jenderal Sudirman Kav. 88, Jakarta Selatan 12930
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 border-t border-zinc-800 pt-6">
                  <Clock className="h-5 w-5 text-gold-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-white text-base">Jam Operasional</h4>
                    <p className="text-sm text-zinc-300 mt-1">Senin — Jumat: 05:30 — 23:00 WIB</p>
                    <p className="text-sm text-zinc-300">Sabtu — Minggu: 06:30 — 21:00 WIB</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 border-t border-zinc-800 pt-6">
                  <Phone className="h-5 w-5 text-gold-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-white text-base">Kontak Langsung</h4>
                    <p className="text-sm text-zinc-300 mt-1">Telepon: (021) 5500-890</p>
                    <p className="text-sm text-zinc-300">WhatsApp: 0812-3456-7890</p>
                    <p className="text-sm text-zinc-300">Email: info@kineticclub.id</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 border border-zinc-800 p-8 sm:p-10 bg-zinc-900 rounded-lg">
              <h3 className="font-heading text-2xl font-bold text-white mb-2">
                Kirim Pesan / Permintaan Kunjungan
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                Isi form di bawah ini dan tim kami akan segera menghubungi Anda melalui WhatsApp.
              </p>

              {submitted ? (
                <div className="p-6 border border-emerald-500/40 bg-emerald-950/30 rounded-lg text-center space-y-2">
                  <p className="font-heading text-xl font-bold text-emerald-400">
                    Pesan Berhasil Terkirim!
                  </p>
                  <p className="text-sm text-zinc-300">
                    Terima kasih. Tim kami akan menghubungi Anda dalam kurun waktu 1x24 jam kerja.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-zinc-300 mb-1.5">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Contoh: Alexander Pratama"
                      className="w-full bg-zinc-950 border border-zinc-700 px-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-zinc-300 mb-1.5">
                        Alamat Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alexander@domain.com"
                        className="w-full bg-zinc-950 border border-zinc-700 px-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-zinc-300 mb-1.5">
                        Nomor WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0812 0000 0000"
                        className="w-full bg-zinc-950 border border-zinc-700 px-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-zinc-300 mb-1.5">
                      Topik yang Ingin Ditanyakan
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-700 px-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition"
                    >
                      <option value="MEMBERSHIP">Paket Membership Gym</option>
                      <option value="1ON1">Sesi Privat Personal Trainer</option>
                      <option value="CLASSES">Jadwal Kelas Kebugaran</option>
                      <option value="VISIT">Kunjungan & Trial Fasilitas</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-zinc-300 mb-1.5">
                      Pesan Tambahan (Opsional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tuliskan pertanyaan atau preferensi jadwal kunjungan Anda..."
                      className="w-full bg-zinc-950 border border-zinc-700 px-4 py-3 text-sm text-white rounded-lg focus:outline-none focus:border-gold-400 transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 font-bold text-sm rounded-lg shadow-md shadow-gold-400/20 transition"
                  >
                    Kirim Pesan
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
