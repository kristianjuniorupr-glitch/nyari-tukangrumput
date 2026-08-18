import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  MapPin, 
  Users,
  ChevronRight,
  TrendingUp,
  Scissors,
  Zap,
  Check
} from 'lucide-react';

interface CustomerHomeProps {
  onStartBooking: () => void;
  onOpenPartnerRegister: () => void;
}

export const CustomerHome: React.FC<CustomerHomeProps> = ({ onStartBooking, onOpenPartnerRegister }) => {
  const { services, partners } = useApp();

  const [beforeAfterTab, setBeforeAfterTab] = useState<'after' | 'before'>('after');

  const superPartner = partners.find(p => p.id === 'part-1') || partners[0];

  return (
    <div className="space-y-20 pb-12">
      
      {/* HERO SECTION */}
      <section className="relative hero-mesh pt-12 pb-20 lg:pt-16 lg:pb-24 border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 text-xs font-extrabold shadow-sm">
                <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
                <span>Pesan Jasa Bersih Halaman Instan Dalam &lt; 3 Menit</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.12] tracking-tight">
                Halaman Rapi Asri, <br />
                <span className="bg-gradient-to-r from-brand-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Tanpa Ribet Cari Tukang
                </span>
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl font-medium">
                Temukan mitra tukang rumput terverifikasi di sekitar lokasi Anda. Harga transparan berbasis luas m², respon instan real-time, tanpa perlu download aplikasi tambahan.
              </p>

              {/* Call-to-Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={onStartBooking}
                  className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-brand-600 via-emerald-600 to-teal-600 hover:from-brand-700 hover:to-emerald-700 text-white font-extrabold px-8 py-4 rounded-2xl shadow-xl shadow-brand-600/30 hover:shadow-2xl hover:shadow-brand-600/40 hover:scale-[1.02] transition-all text-base group"
                >
                  <Sparkles className="w-5 h-5 text-emerald-200" />
                  <span>Pesan Tukang Rumput Sekarang</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={onOpenPartnerRegister}
                  className="flex items-center justify-center gap-2 bg-white hover:bg-slate-100/90 text-slate-800 font-bold px-6 py-4 rounded-2xl border border-slate-300 shadow-sm transition-all text-base hover:scale-[1.01]"
                >
                  <Users className="w-5 h-5 text-slate-600" />
                  <span>Daftar Mitra via Google</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-8 grid grid-cols-3 gap-4 border-t border-slate-200/80 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 shadow-sm">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">Mitra Terverifikasi</p>
                    <p className="text-[11px] text-slate-500 font-medium">KTP & Alat Teruji</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 shadow-sm">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">Respon &lt; 5 Menit</p>
                    <p className="text-[11px] text-slate-500 font-medium">Pencarian Otomatis</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 shadow-sm">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">Rating 4.9 / 5.0</p>
                    <p className="text-[11px] text-slate-500 font-medium">Ratusan Ulasan</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Interactive Card */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -top-8 -left-8 w-44 h-44 bg-emerald-400/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-8 -right-8 w-44 h-44 bg-brand-500/20 rounded-full blur-3xl"></div>

              <div className="glass-card rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200/90 relative space-y-5 animate-float">
                
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={superPartner.photoUrl}
                        alt={superPartner.name}
                        className="w-13 h-13 rounded-full object-cover ring-4 ring-emerald-500 shadow-md"
                      />
                      <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                        {superPartner.name}
                        <span className="bg-emerald-100 text-emerald-800 text-[9px] px-2 py-0.5 rounded-full font-extrabold border border-emerald-300">
                          SUPER MITRA
                        </span>
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <span className="flex items-center text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400 mr-0.5" /> {superPartner.rating}
                        </span>
                        <span>• {superPartner.completedJobs} Pekerjaan Selesai</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Calculator Live Preview */}
                <div className="bg-slate-50/90 rounded-2xl p-4 space-y-2.5 border border-slate-200/80 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Estimasi Luas Halaman:</span>
                    <strong className="text-slate-900 font-bold">75 m² (Sedang)</strong>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Layanan Pilihan:</span>
                    <strong className="text-slate-900 font-bold">Potong Rumput & Bersihkan Gulma</strong>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Estimasi Durasi Kerja:</span>
                    <strong className="text-slate-900 font-bold">~ 90 Menit</strong>
                  </div>
                  <div className="flex justify-between items-center text-slate-900 font-extrabold border-t border-slate-200/80 pt-3 text-sm">
                    <span>Estimasi Biaya Transparan:</span>
                    <span className="text-brand-700 text-lg">Rp 140.000</span>
                  </div>
                </div>

                <button
                  onClick={onStartBooking}
                  className="w-full bg-slate-950 hover:bg-slate-900 text-white font-extrabold py-4 rounded-2xl text-sm transition-all shadow-lg flex items-center justify-center gap-2 hover:scale-[1.01]"
                >
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Hitung Biaya Halaman Rumah Anda</span>
                </button>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES SHOWCASE */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
            Layanan Terpopuler
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Kategori Perawatan Taman Sesuai Kebutuhan</h2>
          <p className="text-slate-600 text-sm font-medium">
            Tarif dihitung secara transparan berdasarkan luas area (m²) tanpa ada biaya tersembunyi di akhir pengerjaan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 font-bold group-hover:bg-gradient-to-tr group-hover:from-emerald-600 group-hover:to-brand-500 group-hover:text-white transition-all shadow-sm">
                  <Sparkles className="w-6 h-6" />
                </div>
                
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base group-hover:text-emerald-700 transition-colors">
                    {srv.name}
                  </h3>
                  <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                    {srv.description}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-6 space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-slate-400 font-semibold">Mulai dari</span>
                  <span className="text-lg font-black text-brand-700">
                    Rp {srv.basePrice.toLocaleString('id-ID')}
                  </span>
                </div>
                <button
                  onClick={onStartBooking}
                  className="w-full bg-slate-100 hover:bg-brand-600 hover:text-white text-slate-800 font-extrabold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Pilih Layanan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BEFORE / AFTER INTERACTIVE SHOWCASE */}
      <section className="bg-slate-950 text-white py-16 rounded-3xl max-w-7xl mx-auto px-6 sm:px-12 relative overflow-hidden shadow-2xl border border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-5 text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/90 px-3.5 py-1.5 rounded-full border border-emerald-800">
              Hasil Kerja Mitra Terbukti
            </span>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight">
              Transformasi Halaman Rapi dalam Sekejap
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Mitra kami mengunggah foto sebelum dan sesudah pengerjaan sebagai jaminan transparansi kualitas hasil pengerjaan.
            </p>

            <div className="pt-2 flex items-center gap-8">
              <div>
                <strong className="text-3xl font-black text-emerald-400">100%</strong>
                <p className="text-xs text-slate-400 font-semibold">Garansi Kerapian</p>
              </div>
              <div className="w-px h-12 bg-slate-800"></div>
              <div>
                <strong className="text-3xl font-black text-emerald-400">500+</strong>
                <p className="text-xs text-slate-400 font-semibold">Halaman Dibereskan</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-rose-400 bg-rose-950/90 px-3 py-1 rounded-full border border-rose-900 inline-block">
                Sebelum (Rumput Liar)
              </span>
              <img
                src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=600&q=80"
                alt="Sebelum"
                className="rounded-2xl h-52 w-full object-cover border border-slate-800 shadow-md"
              />
            </div>
            
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-400 bg-emerald-950/90 px-3 py-1 rounded-full border border-emerald-800 inline-block">
                Sesudah (Rapi & Asri)
              </span>
              <img
                src="https://images.unsplash.com/photo-1592417817098-8f3d6ef23a8d?auto=format&fit=crop&w=600&q=80"
                alt="Sesudah"
                className="rounded-2xl h-52 w-full object-cover border border-emerald-500/50 shadow-md ring-2 ring-emerald-500/30"
              />
            </div>
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Kata Pemilik Rumah yang Sudah Mencoba</h2>
          <p className="text-slate-500 text-sm font-medium">Pengalaman praktis tanpa perlu repot menunggu tukang keliling</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Bu Rina Hermawan',
              city: 'Batununggal, Bandung',
              comment: 'Sangat terbantu! Dulu harus nunggu tukang keliling lewat yang jarang banget. Pak Dedi datang tepat waktu dan pengerjaannya sangat bersih.',
              rating: 5,
              date: '18 Agustus 2026'
            },
            {
              name: 'Pak Hendra Setiawan',
              city: 'Buahbatu, Bandung',
              comment: 'Estimasi harganya jelas dari awal. Tidak ada tawar-menawar yang membingungkan. Tukang rumputnya profesional bawa alat lengkap sendiri.',
              rating: 5,
              date: '15 Agustus 2026'
            },
            {
              name: 'Ibu Maya Larasati',
              city: 'Dago, Bandung',
              comment: 'Langsung pakai dari browser HP tanpa instal aplikasi berat. Status pengerjaannya kelihatan dari WA dan web. Recommended!',
              rating: 5,
              date: '10 Agustus 2026'
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-left hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <div className="flex text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] text-slate-400 font-medium">{item.date}</span>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed italic font-medium">"{item.comment}"</p>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs">{item.name}</h4>
                  <p className="text-[11px] text-slate-500">{item.city}</p>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
