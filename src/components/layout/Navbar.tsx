import React from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, Phone, History, Sparkles, LayoutDashboard, CheckSquare, Settings2, AlertTriangle, UserCheck, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenRegisterPartner?: () => void;
  onOpenGoogleModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  onOpenRegisterPartner,
  onOpenGoogleModal
}) => {
  const { activeRole, orders, partners, settings, currentUser } = useApp();

  const activeOrders = orders.filter(o => o.status !== 'completed' && o.status !== 'cancelled');
  const pendingPartnerVerifications = partners.filter(p => p.verificationStatus === 'pending');

  return (
    <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200/80 sticky top-[41px] z-40 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setCurrentTab('home')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 via-emerald-600 to-brand-500 flex items-center justify-center text-white shadow-lg shadow-brand-500/25 group-hover:scale-105 transition-all">
              <span className="text-xl">🌱</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-slate-900 text-lg tracking-tight group-hover:text-brand-700 transition-colors">
                  Nyari Tukang Rumput
                </span>
                <span className="bg-gradient-to-r from-emerald-500 to-brand-600 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full shadow-sm tracking-wider uppercase">
                  Marketplace
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Platform On-Demand Perawatan Halaman & Taman</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {activeRole === 'customer' && (
              <>
                <button
                  onClick={() => setCurrentTab('home')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentTab === 'home'
                      ? 'bg-brand-50 text-brand-700 font-extrabold shadow-sm ring-1 ring-brand-200'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  Beranda
                </button>
                
                <button
                  onClick={() => setCurrentTab('booking')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition-all shadow-md ${
                    currentTab === 'booking' 
                      ? 'bg-gradient-to-r from-brand-600 to-emerald-600 text-white shadow-brand-500/30 ring-2 ring-emerald-400/40' 
                      : 'bg-brand-600 text-white hover:bg-brand-700 shadow-brand-500/20'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
                  Pesan Tukang Now
                </button>

                {activeOrders.length > 0 && (
                  <button
                    onClick={() => setCurrentTab('tracker')}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      currentTab === 'tracker'
                        ? 'bg-amber-100 text-amber-900 font-extrabold border border-amber-300 shadow-sm'
                        : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200 animate-pulse'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    Pantau Pesanan ({activeOrders.length})
                  </button>
                )}

                <button
                  onClick={() => setCurrentTab('history')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentTab === 'history'
                      ? 'bg-brand-50 text-brand-700 font-extrabold ring-1 ring-brand-200'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <History className="w-3.5 h-3.5" />
                  Riwayat
                </button>
              </>
            )}

            {activeRole === 'partner' && (
              <>
                <button
                  onClick={() => setCurrentTab('partner-dashboard')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentTab === 'partner-dashboard'
                      ? 'bg-brand-50 text-brand-700 font-extrabold ring-1 ring-brand-200'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  Dashboard Kerja
                </button>

                <button
                  onClick={() => setCurrentTab('partner-earnings')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentTab === 'partner-earnings'
                      ? 'bg-brand-50 text-brand-700 font-extrabold ring-1 ring-brand-200'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  💰 Dompet & Saldo
                </button>
              </>
            )}

            {activeRole === 'admin' && (
              <>
                <button
                  onClick={() => setCurrentTab('admin-dashboard')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentTab === 'admin-dashboard' ? 'bg-brand-50 text-brand-700 font-extrabold ring-1 ring-brand-200' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  Ikhtisar
                </button>

                <button
                  onClick={() => setCurrentTab('admin-verifications')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentTab === 'admin-verifications' ? 'bg-brand-50 text-brand-700 font-extrabold ring-1 ring-brand-200' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  Verifikasi Mitra
                  {pendingPartnerVerifications.length > 0 && (
                    <span className="bg-amber-500 text-white text-[9px] px-1.5 py-0.2 rounded-full font-extrabold">
                      {pendingPartnerVerifications.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setCurrentTab('admin-tariff')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentTab === 'admin-tariff' ? 'bg-brand-50 text-brand-700 font-extrabold ring-1 ring-brand-200' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Settings2 className="w-3.5 h-3.5" />
                  Tarif & Komisi
                </button>

                <button
                  onClick={() => setCurrentTab('admin-disputes')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    currentTab === 'admin-disputes' ? 'bg-brand-50 text-brand-700 font-extrabold ring-1 ring-brand-200' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Dispute
                </button>
              </>
            )}
          </nav>

          {/* Right Status Badges & Google Auth */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100/90 py-1.5 px-3 rounded-full border border-slate-200/80 shadow-inner">
              <MapPin className="w-3.5 h-3.5 text-brand-600 shrink-0" />
              <span className="text-[11px]">Cakupan: <strong>{settings.activeCities[0]}</strong> ({settings.activeCities.length} Kota)</span>
            </div>

            {onOpenRegisterPartner && (
              <button
                onClick={onOpenRegisterPartner}
                className="text-xs bg-slate-900 hover:bg-slate-800 text-white font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm hidden sm:block"
              >
                Daftar Mitra via Google
              </button>
            )}

            <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
              {currentUser?.isGoogleConnected ? (
                <div 
                  className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200/70 p-1 pr-3 rounded-full border border-slate-200/80 cursor-pointer transition-all shadow-sm"
                  onClick={() => onOpenGoogleModal && onOpenGoogleModal()}
                >
                  <div className="relative">
                    <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500 shadow" />
                    <span className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow">
                      <svg className="w-3 h-3" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.15C3.24 21.3 7.31 24 12 24z"/>
                      </svg>
                    </span>
                  </div>
                  <div className="hidden xl:block text-left">
                    <p className="text-xs font-bold text-slate-900 leading-tight">{currentUser.name}</p>
                    <p className="text-[10px] text-emerald-600 font-bold truncate max-w-[120px]">{currentUser.email}</p>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => onOpenGoogleModal && onOpenGoogleModal()}
                  className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold text-xs px-3.5 py-2 rounded-xl transition-all shadow-sm"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.15C3.24 21.3 7.31 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.26C.46 8.2.0 10.05.0 12c0 1.95.46 3.8 1.26 5.39l4.02-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.24 2.7 1.26 6.61l4.02 3.15c.95-2.85 3.6-4.96 6.72-4.96z"/>
                  </svg>
                  <span>Masuk via Google</span>
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center justify-around py-2 border-t border-slate-100 text-xs font-bold">
          {activeRole === 'customer' && (
            <>
              <button onClick={() => setCurrentTab('home')} className={`py-1 px-2.5 rounded ${currentTab === 'home' ? 'text-brand-600 font-extrabold' : 'text-slate-600'}`}>
                Beranda
              </button>
              <button onClick={() => setCurrentTab('booking')} className={`py-1 px-2.5 rounded bg-brand-600 text-white font-extrabold shadow`}>
                ⚡ Pesan
              </button>
              {activeOrders.length > 0 && (
                <button onClick={() => setCurrentTab('tracker')} className={`py-1 px-2.5 rounded bg-amber-100 text-amber-900 font-extrabold`}>
                  Pantau ({activeOrders.length})
                </button>
              )}
              <button onClick={() => setCurrentTab('history')} className={`py-1 px-2.5 rounded ${currentTab === 'history' ? 'text-brand-600 font-extrabold' : 'text-slate-600'}`}>
                Riwayat
              </button>
            </>
          )}
          {activeRole === 'partner' && (
            <>
              <button onClick={() => setCurrentTab('partner-dashboard')} className={`py-1 px-3 rounded ${currentTab === 'partner-dashboard' ? 'text-brand-600 font-bold' : 'text-slate-600'}`}>
                Dashboard Kerja
              </button>
              <button onClick={() => setCurrentTab('partner-earnings')} className={`py-1 px-3 rounded ${currentTab === 'partner-earnings' ? 'text-brand-600 font-bold' : 'text-slate-600'}`}>
                Dompet
              </button>
            </>
          )}
          {activeRole === 'admin' && (
            <>
              <button onClick={() => setCurrentTab('admin-dashboard')} className={`py-1 px-2 rounded ${currentTab === 'admin-dashboard' ? 'text-brand-600 font-bold' : 'text-slate-600'}`}>
                Ikhtisar
              </button>
              <button onClick={() => setCurrentTab('admin-verifications')} className={`py-1 px-2 rounded ${currentTab === 'admin-verifications' ? 'text-brand-600 font-bold' : 'text-slate-600'}`}>
                Verifikasi ({pendingPartnerVerifications.length})
              </button>
              <button onClick={() => setCurrentTab('admin-tariff')} className={`py-1 px-2 rounded ${currentTab === 'admin-tariff' ? 'text-brand-600 font-bold' : 'text-slate-600'}`}>
                Tarif
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
