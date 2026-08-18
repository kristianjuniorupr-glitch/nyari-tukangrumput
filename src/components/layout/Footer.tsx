import React from 'react';
import { ShieldCheck, Heart, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <span className="text-xl">🌱</span> Nyari Tukang Rumput
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Platform Marketplace On-Demand Jasa Perawatan Taman & Pemotongan Rumput Terverifikasi Berbasis Website di Indonesia.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold pt-1">
              <ShieldCheck className="w-4 h-4" /> 100% Mitra Terverifikasi & Garansi Kualitas
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-3">Layanan Kami</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Potong Rumput Halaman Kecil</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Potong Rumput Halaman Sedang</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Potong Rumput Area Perkebunan</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Rapikan Taman & Pencabutan Gulma</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-3">Wilayah Layanan</h4>
            <ul className="space-y-2">
              <li>Kota Bandung & Sekitarnya</li>
              <li>Jakarta Selatan, Barat & Timur</li>
              <li>Tangerang & BSD City</li>
              <li>Surabaya & Medan</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-3">Pusat Bantuan</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-emerald-400" /> CS WhatsApp: 0812-9988-7766</li>
              <li className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-emerald-400" /> Email: support@nyaritukangrumput.id</li>
              <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-emerald-400" /> Bandung, Jawa Barat, Indonesia</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Nyari Tukang Rumput. PRD v1.0 Compliant Platform.</p>
          <div className="flex items-center gap-1">
            <span>Dibuat dengan</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>untuk pemilik rumah & tukang rumput Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
