import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { User, Wrench, ShieldCheck, Zap, Layers } from 'lucide-react';

export const RoleSwitcher: React.FC = () => {
  const { activeRole, setActiveRole, orders, partners } = useApp();

  const pakDedi = partners.find(p => p.id === 'part-1');
  const activeOrderCount = orders.filter(o => o.status !== 'completed' && o.status !== 'cancelled').length;

  const roles: { role: UserRole; label: string; icon: React.ReactNode; badge?: string }[] = [
    {
      role: 'customer',
      label: 'Pelanggan (Bu Rina)',
      icon: <User className="w-3.5 h-3.5" />,
      badge: activeOrderCount > 0 ? `${activeOrderCount} Order` : undefined
    },
    {
      role: 'partner',
      label: 'Mitra (Pak Dedi)',
      icon: <Wrench className="w-3.5 h-3.5" />,
      badge: pakDedi?.status === 'online' ? 'ONLINE' : 'OFFLINE'
    },
    {
      role: 'admin',
      label: 'Admin Platform',
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
      badge: 'PRO'
    }
  ];

  return (
    <div className="bg-slate-950 text-white text-xs py-2 px-4 border-b border-slate-800/80 sticky top-0 z-50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        
        <div className="flex items-center gap-2.5">
          <div className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </div>
          <span className="font-extrabold text-emerald-400 flex items-center gap-1 text-[11px] tracking-wide uppercase">
            <Zap className="w-3.5 h-3.5 text-emerald-400" /> Interactive Simulation Mode:
          </span>
          <span className="hidden md:inline text-slate-400 text-[11px]">
            Beralih peran secara langsung untuk menguji fitur PRD v1.0
          </span>
        </div>

        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 shadow-inner">
          {roles.map(r => {
            const isActive = activeRole === r.role;
            return (
              <button
                key={r.role}
                onClick={() => setActiveRole(r.role)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-brand-600 text-white shadow-md ring-1 ring-emerald-400/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {r.icon}
                <span>{r.label}</span>
                {r.badge && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold uppercase tracking-wider ${
                    isActive ? 'bg-white text-emerald-800' : 'bg-slate-800 text-emerald-400 border border-slate-700'
                  }`}>
                    {r.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
