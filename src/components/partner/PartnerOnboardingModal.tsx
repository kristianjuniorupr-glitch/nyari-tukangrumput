import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Upload, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';

interface PartnerOnboardingModalProps {
  onClose: () => void;
}

export const PartnerOnboardingModal: React.FC<PartnerOnboardingModalProps> = ({ onClose }) => {
  const { registerPartner, loginWithGoogle } = useApp();

  const [name, setName] = useState<string>('Pak Joko Susilo');
  const [email, setEmail] = useState<string>('joko.susilo.mitra@gmail.com');
  const [phone, setPhone] = useState<string>('0813-9900-8877');
  const [locationName, setLocationName] = useState<string>('Bandung Barat (Padalarang)');
  const [radiusKm, setRadiusKm] = useState<number>(8);
  const [equipmentInput, setEquipmentInput] = useState<string>('Mesin Potong Gendong Honda, Gunting Taman, Sapu Lidi');
  const [isGoogleLinked, setIsGoogleLinked] = useState<boolean>(true);

  const handleConnectGoogle = () => {
    setIsGoogleLinked(true);
    setEmail('joko.susilo.mitra@gmail.com');
    setName('Pak Joko Susilo');
    loginWithGoogle('joko.susilo.mitra@gmail.com', 'Pak Joko Susilo', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80', 'goog-mitra-9988');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerPartner({
      name,
      email,
      phone,
      locationName,
      radiusKm,
      isGoogleConnected: isGoogleLinked,
      googleId: isGoogleLinked ? 'goog-mitra-9988' : undefined,
      equipmentInfo: equipmentInput.split(',').map(s => s.trim())
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-slate-200 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        <div className="flex justify-between items-start border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-brand-600" /> Pendaftaran Mitra Tukang Rumput Baru
            </h3>
            <p className="text-slate-500 text-xs mt-0.5">Gabung bersama ratusan mitra tukang rumput terverifikasi</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 font-bold">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Google 1-Click Registration Banner */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-900 flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.15C3.24 21.3 7.31 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.26C.46 8.2.0 10.05.0 12c0 1.95.46 3.8 1.26 5.39l4.02-3.15z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.24 2.7 1.26 6.61l4.02 3.15c.95-2.85 3.6-4.96 6.72-4.96z"/>
                </svg>
                Otentikasi Akun Google Mitra
              </span>
              {isGoogleLinked && (
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Terhubung
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500">
              Menghubungkan akun Google mempercepat proses verifikasi dan penarikan penghasilan mitra secara aman.
            </p>
            {!isGoogleLinked && (
              <button
                type="button"
                onClick={handleConnectGoogle}
                className="w-full bg-white hover:bg-slate-100 text-slate-800 font-bold py-2 rounded-xl border border-slate-300 transition-all text-xs flex items-center justify-center gap-2 shadow-sm"
              >
                Hubungkan dengan Akun Google
              </button>
            )}
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Nama Lengkap Sesuai KTP</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-800"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Email Google Terverifikasi</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-800"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Nomor WhatsApp Aktif</label>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-800"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Wilayah Domisili / Basecamp</label>
            <input
              type="text"
              required
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-800"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Radius Jangkauan Kerja (km)</label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="3"
                max="25"
                value={radiusKm}
                onChange={(e) => setRadiusKm(Number(e.target.value))}
                className="flex-1 accent-brand-600"
              />
              <span className="font-extrabold text-brand-700">{radiusKm} km</span>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Peralatan Kerja Yang Dimiliki (Pisahkan Koma)</label>
            <textarea
              rows={2}
              value={equipmentInput}
              onChange={(e) => setEquipmentInput(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-slate-800"
            />
          </div>

          {/* KTP Document upload simulation */}
          <div className="bg-brand-50 p-4 rounded-xl border border-brand-200 space-y-2">
            <label className="block font-bold text-brand-900 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-brand-600" /> Upload Foto KTP & Pasfoto Terverifikasi
            </label>
            <div className="border-2 border-dashed border-brand-300 rounded-xl p-4 text-center bg-white cursor-pointer hover:bg-brand-50/50 transition-colors">
              <Upload className="w-6 h-6 text-brand-600 mx-auto mb-1" />
              <p className="font-bold text-brand-800">File KTP Terlampir (ktp_joko_susilo.jpg)</p>
              <p className="text-[10px] text-slate-400">Verifikasi dokumen otomatis oleh sistem Admin</p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Batal
            </button>
            <button
              type="submit"
              className="bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs px-6 py-2.5 rounded-xl transition-all shadow"
            >
              Kirim Pendaftaran Mitra
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
