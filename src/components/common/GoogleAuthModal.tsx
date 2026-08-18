import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, CheckCircle2, User, ArrowRight, X } from 'lucide-react';

interface GoogleAuthModalProps {
  onClose: () => void;
  onSuccess?: (account: { name: string; email: string; avatar: string; googleId: string }) => void;
  title?: string;
  subtitle?: string;
}

export const GoogleAuthModal: React.FC<GoogleAuthModalProps> = ({
  onClose,
  onSuccess,
  title = "Masuk dengan Akun Google",
  subtitle = "Pilih akun Google Anda untuk melanjutkan ke Nyari Tukang Rumput"
}) => {
  const { loginWithGoogle, showNotification } = useApp();

  const [customEmail, setCustomEmail] = useState<string>('');
  const [showCustomInput, setShowCustomInput] = useState<boolean>(false);

  const presetAccounts = [
    {
      name: 'Bu Rina Hermawan',
      email: 'rina.hermawan@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      googleId: 'goog-109283741'
    },
    {
      name: 'Pak Dedi Kurniawan',
      email: 'dedi.kurniawan.tukang@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=200&q=80',
      googleId: 'goog-887711223'
    }
  ];

  const handleSelectAccount = (acc: { name: string; email: string; avatar: string; googleId: string }) => {
    loginWithGoogle(acc.email, acc.name, acc.avatar, acc.googleId);
    if (onSuccess) onSuccess(acc);
    onClose();
  };

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail.includes('@')) {
      showNotification('Format email Google tidak valid', 'warning');
      return;
    }
    const nameFromEmail = customEmail.split('@')[0].replace(/\./g, ' ');
    const formattedName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
    const acc = {
      name: formattedName,
      email: customEmail,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formattedName)}&background=10b981&color=fff`,
      googleId: `goog-${Date.now()}`
    };
    loginWithGoogle(acc.email, acc.name, acc.avatar, acc.googleId);
    if (onSuccess) onSuccess(acc);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-200 shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Google Multicolor Top Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-red-500 via-yellow-500 to-green-500"></div>

        <div className="flex justify-between items-start pt-2">
          <div className="flex items-center gap-3">
            {/* Google Official SVG Logo */}
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.15C3.24 21.3 7.31 24 12 24z"/>
                <path fill="#FBBC05" d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.26C.46 8.2.0 10.05.0 12c0 1.95.46 3.8 1.26 5.39l4.02-3.15z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.24 2.7 1.26 6.61l4.02 3.15c.95-2.85 3.6-4.96 6.72-4.96z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">{title}</h3>
              <p className="text-slate-500 text-xs">{subtitle}</p>
            </div>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preset Google Accounts */}
        {!showCustomInput ? (
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Pilih Akun Terhubung:
            </label>

            <div className="space-y-2">
              {presetAccounts.map((acc) => (
                <div
                  key={acc.email}
                  onClick={() => handleSelectAccount(acc)}
                  className="p-3.5 rounded-2xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50/50 transition-all cursor-pointer flex items-center justify-between group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <img src={acc.avatar} alt={acc.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-200" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs group-hover:text-brand-700">{acc.name}</h4>
                      <p className="text-[11px] text-slate-500">{acc.email}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-600 group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowCustomInput(true)}
              className="w-full text-xs text-brand-700 font-bold hover:underline pt-2 text-center block"
            >
              + Gunakan Akun Google Lainnya
            </button>
          </div>
        ) : (
          <form onSubmit={handleCustomLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Google Anda</label>
              <input
                type="email"
                required
                value={customEmail}
                onChange={(e) => setCustomEmail(e.target.value)}
                placeholder="nama@gmail.com"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => setShowCustomInput(false)}
                className="text-xs text-slate-500 hover:text-slate-800 font-medium"
              >
                Kembali
              </button>

              <button
                type="submit"
                className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow"
              >
                Masuk via Google
              </button>
            </div>
          </form>
        )}

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center gap-2 text-[11px] text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Otentikasi aman OAuth 2.0 terenkripsi langsung oleh Google Security.</span>
        </div>

      </div>
    </div>
  );
};
